import { usuarioAtual, json } from '@/lib/auth';
import { estado } from '@/lib/servico';

export const dynamic = 'force-dynamic';

export async function GET() {
  const u = await usuarioAtual();
  if (!u) return json({ user: null });
  return json(await estado(u));
}
