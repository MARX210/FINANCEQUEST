import { neon } from '@neondatabase/serverless';

let _sql;
function cliente() {
  if (!_sql) {
    if (!process.env.DATABASE_URL) throw new Error('Configure DATABASE_URL (string de conexão do Neon).');
    _sql = neon(process.env.DATABASE_URL);
  }
  return _sql;
}

// Uso: await sql`select * from users where id = ${id}`
export const sql = (strings, ...vals) => cliente()(strings, ...vals);
// Para consultas montadas em texto: await q('select $1::int', [1])
export const q = (texto, params = []) => cliente().query(texto, params);
