import { sql } from '@/lib/db';
import { json, erro, hashSenha, confere, sha, assinar, verificar, criarSessao, encerrarSessao, usuarioAtual } from '@/lib/auth';
import { enviarCodigo, emailConfigurado } from '@/lib/email';
import { registrarLogin } from '@/lib/servico';
import { EMAIL_RE, nomeDeEmail } from '@/lib/regras';
import { randomInt } from 'node:crypto';

export const dynamic = 'force-dynamic';

const em = (s) => String(s || '').trim().toLowerCase();
const senhaOk = (s) => typeof s === 'string' && s.length >= 6 && s.length <= 100;

const acoes = {
  async login({ email, senha }) {
    const [u] = await sql`select * from users where email = ${em(email)}`;
    if (!u || !(await confere(String(senha || ''), u.senha_hash))) return erro('E-mail ou senha incorretos.');
    await criarSessao(u);
    await registrarLogin(u);
    return json({ ok: true });
  },
  async sair() { await encerrarSessao(); return json({ ok: true }); },

  async cadastro({ nome, email, senha, consent }) {
    email = em(email); nome = String(nome || '').trim().slice(0, 80);
    if (!nome || !EMAIL_RE.test(email)) return erro('Informe nome e e-mail válidos.');
    if (!senhaOk(senha)) return erro('A senha precisa ter pelo menos 6 caracteres.');
    if ((await sql`select 1 from users where email = ${email}`).length) return erro('Já existe uma conta com este e-mail.');
    if ((await sql`select 1 from turma_alunos where email = ${email}`).length) return erro('Este e-mail está cadastrado como aluno. Use "Primeiro acesso do aluno".');
    const [u] = await sql`insert into users (email, senha_hash, papel, nome, consent_at) values (${email}, ${await hashSenha(senha)}, 'prof', ${nome}, ${consent ? new Date() : null}) returning *`;
    await criarSessao(u);
    return json({ ok: true });
  },

  async primeiro({ email, senha, consent }) {
    email = em(email);
    if (!senhaOk(senha)) return erro('A senha precisa ter pelo menos 6 caracteres.');
    if ((await sql`select 1 from users where email = ${email}`).length) return erro('Esta conta já foi ativada. Use "Entrar" ou "Esqueci minha senha".');
    if (!(await sql`select 1 from turma_alunos where email = ${email}`).length) return erro('E-mail não encontrado em nenhuma turma. Fale com seu professor.');
    const [u] = await sql`insert into users (email, senha_hash, papel, nome, consent_at) values (${email}, ${await hashSenha(senha)}, 'aluno', ${nomeDeEmail(email)}, ${consent ? new Date() : null}) returning *`;
    await criarSessao(u);
    await registrarLogin(u);
    return json({ ok: true });
  },

  // Sempre responde igual, exista a conta ou não (não revela quem tem cadastro).
  async esqueci({ email }) {
    email = em(email);
    const resp = { ok: true, msg: 'Se o e-mail estiver cadastrado, enviamos um código de 6 dígitos. Ele vale por 10 minutos.' };
    const [u] = await sql`select id from users where email = ${email}`;
    if (!u) return json(resp);
    const [{ n }] = await sql`select count(*)::int as n from reset_codes where email = ${email} and criado_em > now() - interval '15 minutes'`;
    if (n >= 3) return erro('Muitos pedidos. Espere 15 minutos e tente de novo.', 429);
    const codigo = String(randomInt(100000, 1000000));
    await sql`update reset_codes set usado = true where email = ${email} and not usado`;
    await sql`insert into reset_codes (email, code_hash, expira) values (${email}, ${sha(codigo)}, now() + interval '10 minutes')`;
    try { await enviarCodigo(email, codigo); } catch (e) { console.error(e); return erro('Não foi possível enviar o e-mail agora. Tente de novo.', 502); }
    if (!emailConfigurado() && process.env.NODE_ENV !== 'production') resp.devCodigo = codigo;
    return json(resp);
  },

  async codigo({ email, codigo }) {
    email = em(email);
    const [r] = await sql`select * from reset_codes where email = ${email} and not usado order by criado_em desc limit 1`;
    if (!r) return erro('Código inválido. Peça um novo.');
    if (new Date(r.expira) < new Date()) return erro('Este código expirou. Toque em "Reenviar código".');
    if (r.tentativas >= 5) { await sql`update reset_codes set usado = true where id = ${r.id}`; return erro('Muitas tentativas. Peça um novo código.'); }
    if (sha(String(codigo || '').trim()) !== r.code_hash) {
      await sql`update reset_codes set tentativas = tentativas + 1 where id = ${r.id}`;
      return erro('Código inválido. Confira e tente de novo.');
    }
    await sql`update reset_codes set usado = true where id = ${r.id}`;
    return json({ ok: true, token: await assinar({ email, tipo: 'reset' }, '10m') });
  },

  async nova({ token, senha }) {
    const p = await verificar(String(token || ''));
    if (p?.tipo !== 'reset') return erro('O prazo acabou. Peça um novo código.');
    if (!senhaOk(senha)) return erro('A senha precisa ter pelo menos 6 caracteres.');
    await sql`update users set senha_hash = ${await hashSenha(senha)} where email = ${p.email}`;
    return json({ ok: true });
  },

  async trocar({ atual, nova }) {
    const u = await usuarioAtual();
    if (!u) return erro('Entre de novo.', 401);
    if (!(await confere(String(atual || ''), u.senha_hash))) return erro('Senha atual incorreta.');
    if (!senhaOk(nova)) return erro('A nova senha precisa ter pelo menos 6 caracteres.');
    await sql`update users set senha_hash = ${await hashSenha(nova)} where id = ${u.id}`;
    return json({ ok: true });
  },

  async consent() {
    const u = await usuarioAtual();
    if (u && !u.consent_at) await sql`update users set consent_at = now() where id = ${u.id}`;
    return json({ ok: true });
  }
};

export async function POST(req, { params }) {
  const { acao } = await params;
  const fn = Object.hasOwn(acoes, acao) ? acoes[acao] : null;
  if (!fn) return erro('Não encontrado.', 404);
  let corpo = {};
  try { corpo = await req.json(); } catch {}
  try { return await fn(corpo || {}); } catch (e) { console.error(e); return erro('Algo deu errado. Tente de novo.', 500); }
}
