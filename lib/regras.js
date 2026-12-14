// Regras compartilhadas entre servidor e navegador.

export const estadoReal = (a) =>
  a.estado === 'agendada' && a.quando && new Date(a.quando) <= new Date() ? 'publicada' : a.estado;

// O aluno só vê atividades publicadas ou encerradas destinadas à turma dele. Nunca rascunho.
export const visivel = (a, turmaId) =>
  ['publicada', 'encerrada'].includes(estadoReal(a)) && (a.turmas || []).includes(turmaId);

export const nomeDeEmail = (e) =>
  e.split('@')[0].split(/[._-]/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
