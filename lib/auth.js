import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import { createHash } from 'node:crypto';
import { sql } from './db.js';

const chave = () => {
  const s = process.env.AUTH_SECRET;
  if (!s && process.env.NODE_ENV === 'production') throw new Error('Configure AUTH_SECRET.');
  return new TextEncoder().encode(s || 'dev-somente-local-troque-isto');
};

export const hashSenha = (s) => bcrypt.hash(s, 10);
export const confere = (s, h) => bcrypt.compare(s, h);
export const sha = (s) => createHash('sha256').update(String(s)).digest('hex');

export async function assinar(payload, exp) {
  return new SignJWT(payload).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime(exp).sign(chave());
}
export async function verificar(token) {
  try { return (await jwtVerify(token, chave())).payload; } catch { return null; }
}

export async function criarSessao(u) {
  const t = await assinar({ id: u.id, papel: u.papel }, '7d');
  (await cookies()).set('fq_s', t, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 7 });
}
export async function encerrarSessao() {
  (await cookies()).delete('fq_s');
}
export async function usuarioAtual() {
  const t = (await cookies()).get('fq_s')?.value;
  if (!t) return null;
  const p = await verificar(t);
  if (!p?.id) return null;
  const [u] = await sql`select id, email, nome, papel, avatar, senha_hash, consent_at from users where id = ${p.id}`;
  return u || null;
}

export const json = (dados, status = 200) => Response.json(dados, { status });
export const erro = (msg, status = 400) => Response.json({ erro: msg }, { status });
