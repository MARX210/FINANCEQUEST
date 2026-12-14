// Regras do servidor: o que cada perfil vê e pode fazer.
import { sql } from './db.js';
import { estadoReal, visivel, nomeDeEmail, EMAIL_RE } from './regras.js';
import { STATS_VAZIO, nMed, ganhouProf } from './medalhas.js';
import { modBy, MODS } from './conteudo.js';

export class ErroUso extends Error {}
const falha = (m) => { throw new ErroUso(m); };

const tz = (d = new Date()) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23', weekday: 'short' }).formatToParts(d).map((x) => [x.type, x.value]));
  return { dia: `${p.day}/${p.month}/${p.year}`, hora: +p.hour, fds: /sáb|dom/i.test(p.weekday) };
};
const atvRow = (a) => ({ id: a.id, titulo: a.titulo, desc: a.descricao, ref: a.ref, turmas: a.turmas || [], estado: a.estado, quando: a.quando, pts: a.pts, qs: a.qs });

/* ---------- estatísticas do aluno ---------- */
export async function lerStats(alunoId) {
  const [r] = await sql`select dados from stats where aluno_id = ${alunoId}`;
  return { ...STATS_VAZIO, ...(r?.dados || {}) };
}
async function salvarStats(alunoId, s) {
  await sql`insert into stats (aluno_id, dados) values (${alunoId}, ${JSON.stringify(s)}) on conflict (aluno_id) do update set dados = excluded.dados`;
}
export async function mexerStats(alunoId, fn) {
  const s = await lerStats(alunoId);
  fn(s);
  await salvarStats(alunoId, s);
  return s;
}
export async function registrarLogin(u) {
  if (u.papel !== 'aluno') return;
  const { dia, hora, fds } = tz();
  await mexerStats(u.id, (s) => {
    s.login++;
    if (!s.dias.includes(dia)) s.dias.push(dia);
    if (s.dias.length > 400) s.dias = s.dias.slice(-400);
    if (!s.views.includes('painel')) s.views.push('painel');
    if (hora < 8) s.mad = 1;
    if (hora >= 22) s.cor = 1;
    if (fds) s.fds = 1;
  });
}

/* ---------- contexto de um aluno (para medalhas e desempenho) ---------- */
async function turmaDoEmail(email) {
  const [t] = await sql`select t.id, t.nome, t.serie, t.prof_id from turma_alunos ta join turmas t on t.id = ta.turma_id where ta.email = ${email}`;
  return t || null;
}
async function ctxAluno(alunoId, turma) {
  return (await ctxVarios([alunoId], turma ? [turma] : [], turma ? turma.prof_id : null, { [alunoId]: turma?.id }))[alunoId];
}
// Monta o contexto de vários alunos de uma vez (poucas consultas, mesmo com turmas grandes).
async function ctxVarios(ids, turmas, profId, turmaDe) {
  if (!ids.length) return {};
  const [pts, concl, feitas, sts, atvs, meds] = await Promise.all([
    sql`select aluno_id, coalesce(sum(pts),0)::int as t from pontos where aluno_id = any(${ids}) group by aluno_id`,
    sql`select aluno_id, modulo from licoes_concluidas where aluno_id = any(${ids})`,
    sql`select aluno_id, atividade_id, ac, best, tot, vezes from feitas where aluno_id = any(${ids})`,
    sql`select aluno_id, dados from stats where aluno_id = any(${ids})`,
    profId ? sql`select id, ref, estado, quando, turmas from atividades where prof_id = ${profId}` : [],
    profId ? sql`select id, nome, descricao, icone, atividade_id from medalhas where prof_id = ${profId}` : []
  ]);
  const out = {};
  for (const id of ids) {
    const tid = turmaDe[id];
    const f = Object.fromEntries(feitas.filter((r) => r.aluno_id === id).map((r) => [r.atividade_id, { ac: r.ac, best: r.best, tot: r.tot, vezes: r.vezes }]));
    const visiveis = tid ? atvs.filter((a) => visivel(a, tid)).map((a) => ({ id: a.id, ref: a.ref })) : [];
    const vids = new Set(visiveis.map((a) => a.id));
    out[id] = {
      pts: pts.find((r) => r.aluno_id === id)?.t || 0,
      concl: concl.filter((r) => r.aluno_id === id).map((r) => r.modulo),
      feitas: f,
      st: { ...STATS_VAZIO, ...(sts.find((r) => r.aluno_id === id)?.dados || {}) },
      visiveis,
      profMed: tid ? meds.filter((m) => vids.has(m.atividade_id) || f[m.atividade_id]).map((m) => ({ id: 'p' + m.id, nome: m.nome, desc: m.descricao, ic: m.icone, atv: m.atividade_id })) : []
    };
  }
  return out;
}

/* ---------- ESTADO (o que o navegador recebe) ---------- */
export async function estado(u) {
  const user = { id: u.id, nome: u.nome, email: u.email, papel: u.papel, avatar: u.avatar, consent: !!u.consent_at };
  if (u.papel === 'aluno') {
    const turma = await turmaDoEmail(u.email);
    const ctx = await ctxAluno(u.id, turma);
    let atividades = [], materiais = [], ranking = [];
    if (turma) {
      const [atvs, ass, rk] = await Promise.all([
        sql`select * from atividades where prof_id = ${turma.prof_id} and ${turma.id} = any(turmas) order by criado_em`,
        sql`select id, titulo, descricao, links from assuntos where prof_id = ${turma.prof_id} and ${turma.id} = any(turmas) order by criado_em`,
        sql`select coalesce(sum(p.pts),0)::int as t from turma_alunos ta left join users us on us.email = ta.email left join pontos p on p.aluno_id = us.id where ta.turma_id = ${turma.id} group by ta.email order by t desc limit 4`
      ]);
      atividades = atvs.filter((a) => visivel(a, turma.id)).map((a) => ({ id: a.id, titulo: a.titulo, desc: a.descricao, ref: a.ref, estado: estadoReal(a), pts: a.pts, nq: a.qs.length }));
      const arqs = ass.length ? await sql`select id, assunto_id, nome from arquivos where assunto_id = any(${ass.map((a) => a.id)})` : [];
      materiais = ass.map((a) => ({ id: a.id, titulo: a.titulo, desc: a.descricao, links: a.links || [], arquivos: arqs.filter((f) => f.assunto_id === a.id).map((f) => ({ id: f.id, nome: f.nome })) }));
      // Ranking anônimo: só as 4 maiores pontuações da turma, sem nomes.
      ranking = rk.map((r) => r.t);
    }
    const pontos = await sql`select origem, ref, pts, to_char(criado_em at time zone 'America/Sao_Paulo','DD/MM/YYYY') as data from pontos where aluno_id = ${u.id} order by criado_em desc`;
    return { user, turma: turma && { id: turma.id, nome: turma.nome, serie: turma.serie }, atividades, materiais, ranking, pontos, ctx };
  }
  // professor
  const turmas = await sql`select id, nome, serie from turmas where prof_id = ${u.id} order by serie, nome`;
  const tas = turmas.length ? await sql`select ta.turma_id, ta.email, us.id as uid from turma_alunos ta left join users us on us.email = ta.email where ta.turma_id = any(${turmas.map((t) => t.id)}) order by ta.email` : [];
  const assuntos = await sql`select id, titulo, descricao, links, turmas from assuntos where prof_id = ${u.id} order by criado_em`;
  const arqs = assuntos.length ? await sql`select id, assunto_id, nome, tamanho from arquivos where assunto_id = any(${assuntos.map((a) => a.id)})` : [];
  const atividades = (await sql`select * from atividades where prof_id = ${u.id} order by criado_em`).map(atvRow);
  const medalhas = (await sql`select id, nome, descricao, icone, atividade_id from medalhas where prof_id = ${u.id} order by criado_em`).map((m) => ({ id: m.id, nome: m.nome, desc: m.descricao, ic: m.icone, atv: m.atividade_id }));
  // Desempenho individual (só o professor vê)
  const ativos = tas.filter((x) => x.uid);
  const ctxs = await ctxVarios(ativos.map((x) => x.uid), turmas, u.id, Object.fromEntries(ativos.map((x) => [x.uid, x.turma_id])));
  const desemp = tas.map((x) => {
    if (!x.uid) return { email: x.email, turma: x.turma_id, ativo: false, pts: 0, feitas: 0, med: 0, ganhosMed: {} };
    const c = ctxs[x.uid];
    return { email: x.email, turma: x.turma_id, ativo: true, pts: c.pts, feitas: c.visiveis.filter((a) => c.feitas[a.id]).length, med: nMed(c), ganhosMed: Object.fromEntries(medalhas.map((m) => [m.id, ganhouProf(c, m)])) };
  });
  return {
    user,
    turmas: turmas.map((t) => ({ ...t, alunos: tas.filter((a) => a.turma_id === t.id).map((a) => ({ email: a.email, ativo: !!a.uid })) })),
    assuntos: assuntos.map((a) => ({ id: a.id, titulo: a.titulo, desc: a.descricao, links: a.links || [], turmas: a.turmas || [], arquivos: arqs.filter((f) => f.assunto_id === a.id).map((f) => ({ id: f.id, nome: f.nome, tamanho: f.tamanho })) })),
    atividades, medalhas, desemp
  };
}

/* ---------- AÇÕES DO ALUNO ---------- */
const EVENTOS = ['cons', 'imp', 'emp', 'empr', 'troca', 'meta', 'glo', 'mat', 'tema'];
const VIEWS = ['painel', 'licoes', 'quizzes', 'avatar', 'guia', 'recompensas', 'perfil'];

async function atvVisivelAluno(u, atvId) {
  const turma = await turmaDoEmail(u.email);
  if (!turma) falha('Você ainda não está em uma turma.');
  const [a] = await sql`select * from atividades where id = ${atvId} and prof_id = ${turma.prof_id}`;
  if (!a || !visivel(a, turma.id)) falha('Atividade não disponível.');
  return a;
}

export const acoesAluno = {
  async concluirLicao(u, { m }) {
    const mod = modBy(m); if (!mod) falha('Lição inválida.');
    await sql`insert into licoes_concluidas (aluno_id, modulo) values (${u.id}, ${m}) on conflict do nothing`;
    await sql`insert into pontos (aluno_id, origem, ref, chave, pts) values (${u.id}, 'Lição concluída', ${mod.t}, ${'lic:' + m}, 20) on conflict do nothing`;
    return { ok: true };
  },
  async quizIniciar(u, { atv }) {
    const a = await atvVisivelAluno(u, +atv);
    if (estadoReal(a) !== 'publicada') falha('Esta atividade está encerrada.');
    const [t] = await sql`insert into tentativas (aluno_id, atividade_id) values (${u.id}, ${a.id}) returning id`;
    return { tent: t.id, titulo: a.titulo, pts: a.pts, qs: a.qs.map((x) => ({ p: x.p, o: x.o })) };
  },
  async quizResponder(u, { tent, r }) {
    const [t] = await sql`select * from tentativas where id = ${+tent} and aluno_id = ${u.id} and not finalizada`;
    if (!t) falha('Tentativa inválida.');
    const [a] = await sql`select qs from atividades where id = ${t.atividade_id}`;
    const i = t.respostas.length;
    if (i >= a.qs.length) falha('Todas as perguntas já foram respondidas.');
    const resp = +r;
    const respostas = [...t.respostas, resp];
    await sql`update tentativas set respostas = ${JSON.stringify(respostas)} where id = ${t.id}`;
    const Q = a.qs[i];
    return { certo: resp === Q.c, c: Q.c, e: Q.e || '' };
  },
  async quizFinalizar(u, { tent }) {
    const [t] = await sql`select * from tentativas where id = ${+tent} and aluno_id = ${u.id} and not finalizada`;
    if (!t) falha('Tentativa inválida.');
    const [a] = await sql`select * from atividades where id = ${t.atividade_id}`;
    if (t.respostas.length < a.qs.length) falha('Responda todas as perguntas.');
    await sql`update tentativas set finalizada = true where id = ${t.id}`;
    let ac = 0, seq = 0, maxSeq = 0;
    a.qs.forEach((q, i) => { if (t.respostas[i] === q.c) { ac++; seq++; maxSeq = Math.max(maxSeq, seq); } else seq = 0; });
    const tot = a.qs.length;
    const [f] = await sql`select * from feitas where aluno_id = ${u.id} and atividade_id = ${a.id}`;
    const [md] = await sql`select id, nome, descricao, icone from medalhas where atividade_id = ${a.id} limit 1`;
    const antes = f ? f.best / f.tot >= 0.7 : false;
    let ganhos = null;
    if (!f) {
      await sql`insert into feitas (aluno_id, atividade_id, ac, best, tot) values (${u.id}, ${a.id}, ${ac}, ${ac}, ${tot})`;
      ganhos = ac * a.pts;
      if (ganhos) await sql`insert into pontos (aluno_id, origem, ref, chave, pts) values (${u.id}, 'Atividade', ${a.titulo}, ${'atv:' + a.id}, ${ganhos}) on conflict do nothing`;
    } else {
      await sql`update feitas set vezes = vezes + 1, best = greatest(best, ${ac}), tot = ${tot}, atualizado_em = now() where aluno_id = ${u.id} and atividade_id = ${a.id}`;
    }
    await mexerStats(u.id, (s) => {
      s.qz++; s.ac += ac; if (ac === tot) s.perf++;
      s.combo = Math.max(s.combo, maxSeq);
      if (f) { s.ref++; if (ac > f.best) s.sup++; }
    });
    const depois = Math.max(f?.best || 0, ac) / tot >= 0.7;
    return { ac, tot, ganhos, medalha: md ? { nome: md.nome, desc: md.descricao, ic: md.icone, nova: !antes && depois, tem: depois } : null };
  },
  async evento(u, { k, v }) {
    if (k === 'uf') { if (!/^[A-Z]{2}$/.test(v || '')) falha('UF inválida'); await mexerStats(u.id, (s) => { if (!s.ufs.includes(v)) s.ufs.push(v); }); return { ok: true }; }
    if (k === 'view') { if (!VIEWS.includes(v)) return { ok: true }; await mexerStats(u.id, (s) => { if (!s.views.includes(v)) s.views.push(v); }); return { ok: true }; }
    if (!EVENTOS.includes(k)) falha('Evento inválido');
    await mexerStats(u.id, (s) => { s[k] = (s[k] || 0) + 1; });
    return { ok: true };
  },
  async avatar(u, { av }) {
    const lim = { pele: 4, cabelo: 5, estilo: 3, aces: 4, fundo: 5 };
    const a = {};
    for (const [k, n] of Object.entries(lim)) { const x = +av?.[k]; if (!(x >= 0 && x < n)) falha('Avatar inválido'); a[k] = x; }
    await sql`update users set avatar = ${JSON.stringify(a)} where id = ${u.id}`;
    await mexerStats(u.id, (s) => { s.ava++; });
    return { ok: true };
  }
};

/* ---------- AÇÕES DO PROFESSOR ---------- */
const meu = async (tabela, id, u) => {
  const r = await (tabela === 'turmas' ? sql`select * from turmas where id = ${+id} and prof_id = ${u.id}`
    : tabela === 'assuntos' ? sql`select * from assuntos where id = ${+id} and prof_id = ${u.id}`
    : tabela === 'atividades' ? sql`select * from atividades where id = ${+id} and prof_id = ${u.id}`
    : sql`select * from medalhas where id = ${+id} and prof_id = ${u.id}`);
  if (!r[0]) falha('Não encontrado.');
  return r[0];
};
const minhasTurmas = async (u, ids) => {
  const mine = (await sql`select id from turmas where prof_id = ${u.id}`).map((r) => r.id);
  const L = [...new Set((ids || []).map(Number))].filter((x) => mine.includes(x));
  return L;
};
const txt = (s, n = 200) => String(s ?? '').trim().slice(0, n);

export const acoesProf = {
  async turmaSalvar(u, { id, nome, serie }) {
    nome = txt(nome, 40); serie = +serie;
    if (!nome || ![1, 2, 3].includes(serie)) falha('Informe o nome e a série (1º, 2º ou 3º ano).');
    if (id) { await meu('turmas', id, u); await sql`update turmas set nome = ${nome}, serie = ${serie} where id = ${+id}`; }
    else await sql`insert into turmas (prof_id, nome, serie) values (${u.id}, ${nome}, ${serie})`;
    return { ok: true };
  },
  async turmaExcluir(u, { id }) {
    await meu('turmas', id, u);
    await sql`delete from turmas where id = ${+id}`;
    return { ok: true };
  },
  async alunosAdicionar(u, { turma, emails }) {
    const t = await meu('turmas', turma, u);
    const L = [...new Set(String(emails || '').split(/[\s,;]+/).map((s) => s.trim().toLowerCase()).filter(Boolean))].slice(0, 200);
    let ok = 0; const bad = [];
    for (const e of L) {
      if (!EMAIL_RE.test(e)) { bad.push(e + ' (inválido)'); continue; }
      const [p] = await sql`select papel from users where email = ${e}`;
      if (p?.papel === 'prof') { bad.push(e + ' (é professor)'); continue; }
      const [o] = await sql`select t.nome, t.id from turma_alunos ta join turmas t on t.id = ta.turma_id where ta.email = ${e}`;
      if (o) { if (o.id !== t.id) bad.push(e + ' (já está em outra turma: ' + o.nome + ')'); continue; }
      await sql`insert into turma_alunos (turma_id, email) values (${t.id}, ${e})`; ok++;
    }
    return { ok, bad };
  },
  async alunoRemover(u, { turma, email }) {
    await meu('turmas', turma, u);
    await sql`delete from turma_alunos where turma_id = ${+turma} and email = ${String(email).toLowerCase()}`;
    return { ok: true };
  },
  async alunoDetalhe(u, { email }) {
    const [x] = await sql`select ta.email, t.id as turma_id, t.nome from turma_alunos ta join turmas t on t.id = ta.turma_id where ta.email = ${email} and t.prof_id = ${u.id}`;
    if (!x) falha('Aluno não encontrado nas suas turmas.');
    const [al] = await sql`select id from users where email = ${email}`;
    if (!al) return { email, ativo: false, pontos: [], feitas: [] };
    const pontos = await sql`select origem, ref, pts, to_char(criado_em at time zone 'America/Sao_Paulo','DD/MM/YYYY') as data from pontos where aluno_id = ${al.id} order by criado_em desc`;
    const feitas = await sql`select a.titulo, f.ac, f.best, f.tot, f.vezes from feitas f join atividades a on a.id = f.atividade_id where f.aluno_id = ${al.id} and a.prof_id = ${u.id}`;
    const concl = (await sql`select modulo from licoes_concluidas where aluno_id = ${al.id}`).map((r) => modBy(r.modulo)?.t).filter(Boolean);
    return { email, ativo: true, pontos, feitas, concl };
  },
  async assuntoSalvar(u, { id, titulo, desc, links, turmas }) {
    titulo = txt(titulo, 120);
    const T = await minhasTurmas(u, turmas);
    if (!titulo || !T.length) falha('Informe o título e pelo menos uma turma.');
    const L = (links || []).slice(0, 30).map((l) => ({ url: txt(l.url, 500), tipo: txt(l.tipo, 30) })).filter((l) => /^https?:\/\/\S+\.\S+/.test(l.url));
    if (id) {
      await meu('assuntos', id, u);
      await sql`update assuntos set titulo = ${titulo}, descricao = ${txt(desc, 2000)}, links = ${JSON.stringify(L)}, turmas = ${T} where id = ${+id}`;
      return { id: +id };
    }
    const [r] = await sql`insert into assuntos (prof_id, titulo, descricao, links, turmas) values (${u.id}, ${titulo}, ${txt(desc, 2000)}, ${JSON.stringify(L)}, ${T}) returning id`;
    return { id: r.id };
  },
  async assuntoExcluir(u, { id }) { await meu('assuntos', id, u); await sql`delete from assuntos where id = ${+id}`; return { ok: true }; },
  async arquivoExcluir(u, { id }) {
    const [f] = await sql`select f.id from arquivos f join assuntos a on a.id = f.assunto_id where f.id = ${+id} and a.prof_id = ${u.id}`;
    if (!f) falha('Arquivo não encontrado.');
    await sql`delete from arquivos where id = ${+id}`;
    return { ok: true };
  },
  async atividadeSalvar(u, d) {
    const titulo = txt(d.titulo, 120);
    const T = await minhasTurmas(u, d.turmas);
    const estado = ['rascunho', 'publicada', 'agendada', 'encerrada', 'arquivada'].includes(d.estado) ? d.estado : 'rascunho';
    if (!titulo) falha('Dê um título para a atividade.');
    if (!T.length) falha('Escolha pelo menos uma turma.');
    const ref = String(d.ref || '');
    const refOk = MODS.some((m) => m.id === ref) || (/^as\d+$/.test(ref) && (await sql`select 1 from assuntos where id = ${+ref.slice(2)} and prof_id = ${u.id}`).length);
    if (!refOk) falha('Escolha o assunto.');
    let quando = null;
    if (estado === 'agendada') { quando = d.quando ? new Date(d.quando) : null; if (!quando || isNaN(quando)) falha('Escolha a data de liberação.'); }
    const qs = [];
    for (const [i, q] of (d.qs || []).slice(0, 50).entries()) {
      const ops = (q.o || []).map((o) => txt(o, 300));
      const keep = ops.map((o, j) => [o, j]).filter(([o]) => o);
      if (!txt(q.p) || keep.length < 2 || !ops[q.c]) falha(`Complete a pergunta ${i + 1}: enunciado, pelo menos 2 alternativas e a correta marcada.`);
      qs.push({ p: txt(q.p, 600), o: keep.map((x) => x[0]), c: keep.findIndex((x) => x[1] === +q.c), e: txt(q.e, 600) });
    }
    if (!qs.length) falha('Adicione pelo menos uma pergunta.');
    const pts = Math.min(100, Math.max(1, +d.pts || 10));
    if (d.id) {
      await meu('atividades', d.id, u);
      await sql`update atividades set titulo = ${titulo}, descricao = ${txt(d.desc, 600)}, ref = ${ref}, turmas = ${T}, estado = ${estado}, quando = ${quando}, pts = ${pts}, qs = ${JSON.stringify(qs)} where id = ${+d.id}`;
    } else {
      await sql`insert into atividades (prof_id, titulo, descricao, ref, turmas, estado, quando, pts, qs) values (${u.id}, ${titulo}, ${txt(d.desc, 600)}, ${ref}, ${T}, ${estado}, ${quando}, ${pts}, ${JSON.stringify(qs)})`;
    }
    return { ok: true, estado };
  },
  async atividadeDuplicar(u, { id }) {
    const a = await meu('atividades', id, u);
    await sql`insert into atividades (prof_id, titulo, descricao, ref, turmas, estado, pts, qs) values (${u.id}, ${a.titulo + ' (cópia)'}, ${a.descricao}, ${a.ref}, ${a.turmas}, 'rascunho', ${a.pts}, ${JSON.stringify(a.qs)})`;
    return { ok: true };
  },
  async atividadeEstado(u, { id, estado }) {
    await meu('atividades', id, u);
    if (!['rascunho', 'publicada', 'encerrada', 'arquivada'].includes(estado)) falha('Estado inválido.');
    if (estado === 'publicada') await sql`update atividades set estado = 'publicada', quando = null where id = ${+id}`;
    else await sql`update atividades set estado = ${estado} where id = ${+id}`;
    return { ok: true };
  },
  async medalhaSalvar(u, { id, nome, desc, ic, atv }) {
    nome = txt(nome, 60);
    if (!nome) falha('Informe o nome da medalha.');
    await meu('atividades', atv, u);
    const icone = ['star', 'trophy', 'coin', 'shield', 'flag', 'piggy', 'target', 'spark', 'trend', 'medal'].includes(ic) ? ic : 'star';
    if (id) { await meu('medalhas', id, u); await sql`update medalhas set nome = ${nome}, descricao = ${txt(desc, 200)}, icone = ${icone}, atividade_id = ${+atv} where id = ${+id}`; }
    else await sql`insert into medalhas (prof_id, nome, descricao, icone, atividade_id) values (${u.id}, ${nome}, ${txt(desc, 200)}, ${icone}, ${+atv})`;
    return { ok: true };
  },
  async medalhaExcluir(u, { id }) { await meu('medalhas', id, u); await sql`delete from medalhas where id = ${+id}`; return { ok: true }; },
  async icmsSalvar(u, { uf, valor }) {
    const v = +valor;
    if (!(v > 0 && v < 40)) falha('Alíquota inválida.');
    const [r] = await sql`select valor from dados where chave = 'icms'`;
    const L = r?.valor || (await import('./conteudo.js')).UFS_PADRAO;
    const i = L.findIndex((x) => x[0] === uf);
    if (i < 0) falha('Estado inválido.');
    L[i] = [L[i][0], L[i][1], v, L[i][3]].filter((x) => x !== undefined);
    await sql`insert into dados (chave, valor, fonte, atualizado_em) values ('icms', ${JSON.stringify(L)}, ${'Atualizado por ' + u.nome}, now()) on conflict (chave) do update set valor = excluded.valor, fonte = excluded.fonte, atualizado_em = now()`;
    return { ok: true };
  }
};
export { nomeDeEmail };
