import { json } from '@/lib/auth';
import { taxasAtuais } from '@/lib/dados';

export const dynamic = 'force-dynamic';

export async function GET() {
  return json(await taxasAtuais());
}
