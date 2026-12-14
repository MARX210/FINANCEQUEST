import { json } from '@/lib/auth';
import { lerIcms } from '@/lib/dados';

export const dynamic = 'force-dynamic';

export async function GET() {
  return json(await lerIcms());
}
