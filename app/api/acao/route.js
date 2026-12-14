import { usuarioAtual, json, erro } from '@/lib/auth';
import { acoesAluno, acoesProf, ErroUso } from '@/lib/servico';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const u = await usuarioAtual();
  if (!u) return erro('Sua sessão terminou. Entre de novo.', 401);
  let corpo;
  try { corpo = await req.json(); } catch { return erro('Pedido inválido.'); }
  const mapa = u.papel === 'prof' ? acoesProf : acoesAluno;
  const fn = Object.hasOwn(mapa, corpo?.tipo) ? mapa[corpo.tipo] : null;
  if (!fn) return erro('Ação não permitida.', 403);
  try {
    return json(await fn(u, corpo.dados || {}));
  } catch (e) {
    if (e instanceof ErroUso) return erro(e.message);
    console.error(e);
    return erro('Algo deu errado. Tente de novo.', 500);
  }
}
