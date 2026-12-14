import { json, erro, usuarioAtual } from '@/lib/auth';
import { buscarProduto, detalheNcm } from '@/lib/dados';

export const dynamic = 'force-dynamic';

// ?q=celular  -> lista de produtos (NCM)
// ?ncm=85171300 -> IPI e Imposto de Importação em vigor (Receita Federal / TIPI)
export async function GET(req) {
  if (!(await usuarioAtual())) return erro('Entre de novo.', 401);
  const p = new URL(req.url).searchParams;
  try {
    if (p.get('ncm')) return json(await detalheNcm(p.get('ncm').replace(/[^\d.]/g, '')));
    const q = (p.get('q') || '').trim();
    if (q.length < 2) return erro('Digite pelo menos 2 letras.');
    return json({ resultados: await buscarProduto(q) });
  } catch (e) {
    console.error(e);
    return erro('A consulta de produtos está fora do ar agora. Tente mais tarde.', 502);
  }
}
