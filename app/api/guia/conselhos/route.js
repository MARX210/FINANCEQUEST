import { usuarioAtual, json, erro } from '@/lib/auth';
import { conselhosIA, conselhosRegras } from '@/lib/guia';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const u = await usuarioAtual();
  if (!u) return erro('Entre de novo.', 401);
  const g = await req.json().catch(() => ({}));
  try {
    const ia = await conselhosIA(g);
    if (ia) return json({ out: ia, fonte: 'ia' });
  } catch (e) { console.error('IA indisponível:', e.message); }
  return json({ out: conselhosRegras(g), fonte: 'regras' });
}
