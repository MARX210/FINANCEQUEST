import { sql } from '@/lib/db';
import { usuarioAtual, erro } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// Baixa o arquivo: o professor dono ou alunos das turmas do assunto.
export async function GET(req, { params }) {
  const { id } = await params;
  const u = await usuarioAtual();
  if (!u) return erro('Entre para baixar.', 401);
  const [f] = await sql`select f.nome, f.tipo, encode(f.dados, 'base64') as b64, a.prof_id, a.turmas from arquivos f join assuntos a on a.id = f.assunto_id where f.id = ${+id}`;
  if (!f) return erro('Arquivo não encontrado.', 404);
  let pode = u.papel === 'prof' && f.prof_id === u.id;
  if (u.papel === 'aluno') {
    const [t] = await sql`select ta.turma_id from turma_alunos ta join turmas t on t.id = ta.turma_id where ta.email = ${u.email} and t.prof_id = ${f.prof_id}`;
    pode = !!t && (f.turmas || []).includes(t.turma_id);
  }
  if (!pode) return erro('Sem permissão.', 403);
  return new Response(Buffer.from(f.b64, 'base64'), {
    headers: { 'Content-Type': f.tipo || 'application/octet-stream', 'Content-Disposition': `inline; filename*=UTF-8''${encodeURIComponent(f.nome)}`, 'Cache-Control': 'private, max-age=3600' }
  });
}
