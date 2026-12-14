import { json, erro } from '@/lib/auth';
import { atualizarTaxas } from '@/lib/dados';

export const dynamic = 'force-dynamic';

// Chamado todo dia pela Vercel (vercel.json). Atualiza juros e Selic no Banco Central.
export async function GET(req) {
  const s = process.env.CRON_SECRET;
  if (s && req.headers.get('authorization') !== `Bearer ${s}`) return erro('Não autorizado.', 401);
  const r = await atualizarTaxas();
  return json({ ok: true, ...r });
}
