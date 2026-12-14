import { sql } from '@/lib/db';
import { usuarioAtual, json, erro } from '@/lib/auth';

export const dynamic = 'force-dynamic';
const MAX = 4 * 1024 * 1024; // 4 MB por arquivo

// Professor envia um arquivo para um assunto dele.
export async function POST(req) {
  const u = await usuarioAtual();
  if (u?.papel !== 'prof') return erro('Só professores enviam arquivos.', 403);
  const fd = await req.formData();
  const assunto = +fd.get('assunto');
  const f = fd.get('arquivo');
  if (!f || typeof f === 'string') return erro('Escolha um arquivo.');
  if (f.size > MAX) return erro(`"${f.name}" passa de 4 MB. Para arquivos grandes, use um link do Google Drive.`);
  const [a] = await sql`select id from assuntos where id = ${assunto} and prof_id = ${u.id}`;
  if (!a) return erro('Assunto não encontrado.', 404);
  const buf = Buffer.from(await f.arrayBuffer());
  const [r] = await sql`insert into arquivos (assunto_id, nome, tipo, tamanho, dados) values (${assunto}, ${String(f.name).slice(0, 150)}, ${f.type || 'application/octet-stream'}, ${f.size}, ${'\\x' + buf.toString('hex')}::bytea) returning id`;
  return json({ id: r.id });
}
