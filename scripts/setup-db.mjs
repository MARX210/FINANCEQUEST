// Cria as tabelas no Neon e grava os valores iniciais.
// Uso: DATABASE_URL=... npm run db:setup          (só estrutura)
//      DATABASE_URL=... npm run db:setup -- --demo (estrutura + professor, turma e atividades de exemplo)
import { readFileSync, existsSync } from 'node:fs';
import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
import { UFS_PADRAO, TAXAS_PADRAO } from '../lib/conteudo.js';

if (existsSync('.env.local') && !process.env.DATABASE_URL) {
  for (const l of readFileSync('.env.local', 'utf8').split('\n')) {
    const m = l.match(/^\s*([A-Z_]+)\s*=\s*"?([^"]*)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
if (!process.env.DATABASE_URL) { console.error('Defina DATABASE_URL (string de conexão do Neon).'); process.exit(1); }
const sql = neon(process.env.DATABASE_URL);

const ddl = readFileSync(new URL('../db/schema.sql', import.meta.url), 'utf8')
  .split('\n').filter((l) => !l.trim().startsWith('--')).join('\n')
  .split(';').map((s) => s.trim()).filter(Boolean);
for (const cmd of ddl) await sql.query(cmd);
console.log(`Tabelas prontas (${ddl.length} comandos).`);

await sql`insert into dados (chave, valor, fonte) values ('icms', ${JSON.stringify(UFS_PADRAO)}, 'Legislação estadual, alíquota geral 2026') on conflict (chave) do nothing`;
await sql`insert into dados (chave, valor, fonte, atualizado_em) values ('taxas', ${JSON.stringify(TAXAS_PADRAO)}, 'inicial', now() - interval '2 days') on conflict (chave) do nothing`;
console.log('Valores iniciais de ICMS e juros gravados.');

if (process.argv.includes('--demo')) {
  const dom = process.env.DEMO_DOMINIO || '@escola.pr.gov.br';
  const senha = await bcrypt.hash('123456', 10);
  const [p] = await sql`insert into users (email, senha_hash, papel, nome) values (${'prof.demo' + dom}, ${senha}, 'prof', 'Professor Demo')
    on conflict (email) do update set nome = excluded.nome returning id`;
  const [t] = await sql`insert into turmas (prof_id, nome, serie) values (${p.id}, '1º A', 1) returning id`;
  for (const n of ['aluno.demo', 'ana.souza', 'bruno.lima']) await sql`insert into turma_alunos (turma_id, email) values (${t.id}, ${n + dom}) on conflict do nothing`;
  await sql`insert into users (email, senha_hash, papel, nome) values (${'aluno.demo' + dom}, ${senha}, 'aluno', 'Aluno Demo') on conflict (email) do nothing`;
  const q1 = [
    { p: 'Você recebe R$ 500 de mesada. Pela regra 50-30-20, quanto iria para poupança e metas?', o: ['R$ 50', 'R$ 100', 'R$ 150', 'R$ 250'], c: 1, e: '20% de R$ 500 é R$ 100.' },
    { p: 'Qual destes gastos é uma necessidade?', o: ['Tênis novo de marca', 'Transporte para a escola', 'Assinatura de streaming', 'Lanche no shopping'], c: 1, e: 'Transporte para estudar é essencial; os outros são desejos.' },
    { p: 'Seu orçamento do mês fechou negativo. Qual é o melhor primeiro passo?', o: ['Pegar um empréstimo', 'Rever os desejos e cortar gastos', 'Ignorar e esperar o próximo mês', 'Passar tudo no cartão'], c: 1, e: 'Cortar desejos resolve sem criar dívida.' },
    { p: 'O que é um orçamento?', o: ['Um plano de entradas e saídas do dinheiro', 'Um tipo de investimento', 'Um empréstimo do banco', 'Uma conta poupança'], c: 0, e: 'Orçamento é o plano de para onde o dinheiro vai.' }];
  const q2 = [
    { p: 'O que acontece ao pagar só o mínimo da fatura do cartão?', o: ['A dívida some', 'O restante entra no rotativo, com juros altos', 'O banco perdoa a diferença', 'Nada muda'], c: 1, e: 'O saldo restante vai para o rotativo, que tem juros muito altos.' },
    { p: 'Para comparar dois empréstimos, o melhor é olhar...', o: ['A cor do cartão', 'O CET', 'Só o número de parcelas', 'O nome do banco'], c: 1, e: 'O CET mostra o custo total, com juros e tarifas.' },
    { p: 'Uma compra de R$ 1.200 em 12x sem juros compromete quanto por mês?', o: ['R$ 12', 'R$ 100', 'R$ 120', 'R$ 1.200'], c: 1, e: 'R$ 1.200 ÷ 12 = R$ 100 por mês, durante um ano.' }];
  const [a1] = await sql`insert into atividades (prof_id, titulo, descricao, ref, turmas, estado, pts, qs) values (${p.id}, 'Desafio de Orçamento', 'Teste suas habilidades de orçamento com cenários da vida real.', 'm1', ${[t.id]}, 'publicada', 10, ${JSON.stringify(q1)}) returning id`;
  const [a2] = await sql`insert into atividades (prof_id, titulo, descricao, ref, turmas, estado, pts, qs) values (${p.id}, 'Quiz de Crédito Consciente', 'Quão bem você entende cartão, juros e parcelas?', 'm2', ${[t.id]}, 'publicada', 10, ${JSON.stringify(q2)}) returning id`;
  await sql`insert into medalhas (prof_id, nome, descricao, icone, atividade_id) values (${p.id}, 'Orçamento em Dia', 'Mandou bem no Desafio de Orçamento.', 'coin', ${a1.id}), (${p.id}, 'Crédito Consciente', 'Entende como o crédito funciona.', 'shield', ${a2.id})`;
  console.log(`Demo criada: prof.demo${dom} e aluno.demo${dom} (senha 123456).`);
}
