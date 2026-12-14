// 108 medalhas automáticas. Funciona igual no servidor e no navegador.
// ctx = { pts, concl: [], feitas: { [atividadeId]: { best, tot } }, st: {}, visiveis: [{ id, ref }], profMed: [{ id, atv }] }
import { MODS } from './conteudo.js';

export const TIERS = [['Bronze', '#d08a4a', '#5a2e08'], ['Prata', '#cfd6e0', '#3c4656'], ['Ouro', '#f2b544', '#5e3a00'], ['Diamante', '#8fe3ff', '#08485f']];
export const CATC = { Pontos: '#f2b544', 'Lições': '#5ab4e5', Quizzes: '#f07a6b', Atividades: '#38c98b', Rotina: '#9aa8ff', Guia: '#38c1c7', Impostos: '#e8a020', 'Crédito': '#d9484a', Avatar: '#f39bb0', Materiais: '#7fc97f', 'Coleção': '#c9a2ff', 'Módulos': '#2aa876', Especiais: '#ff8a3d' };

export const STATS_VAZIO = { login: 0, dias: [], views: [], ufs: [], qz: 0, perf: 0, ac: 0, combo: 0, ref: 0, sup: 0, cons: 0, imp: 0, emp: 0, empr: 0, troca: 0, meta: 0, glo: 0, ava: 0, mat: 0, tema: 0, mad: 0, cor: 0, fds: 0 };

const MT = [
  ['pts', 'Acumulador', 'coin', 'Pontos', [50, 150, 300, 600], 'Junte {n} pontos'],
  ['lic', 'Estudioso', 'book', 'Lições', [1, 2, 4, 6], 'Conclua {n} lição|Conclua {n} lições'],
  ['qz', 'Desafiante', 'target', 'Quizzes', [1, 3, 5, 10], 'Termine {n} quiz|Termine {n} quizzes'],
  ['perf', 'Gabarito', 'star', 'Quizzes', [1, 2, 3, 5], 'Gabarite {n} quiz|Gabarite {n} quizzes'],
  ['ac', 'Certeiro', 'check', 'Quizzes', [5, 15, 30, 60], 'Acerte {n} perguntas'],
  ['combo', 'Embalado', 'spark', 'Quizzes', [3, 5, 8, 12], 'Acerte {n} perguntas seguidas'],
  ['ref', 'Persistente', 'clock', 'Quizzes', [1, 3, 5, 10], 'Refaça {n} quiz para treinar|Refaça {n} quizzes para treinar'],
  ['sup', 'Superação', 'trend', 'Quizzes', [1, 2, 3, 5], 'Melhore sua nota {n} vez|Melhore sua nota {n} vezes'],
  ['atv', 'Dedicação', 'clip', 'Atividades', [1, 2, 3, 5], 'Conclua {n} atividade|Conclua {n} atividades'],
  ['login', 'Presença', 'home', 'Rotina', [1, 5, 10, 20], 'Entre no app {n} vez|Entre no app {n} vezes'],
  ['dias', 'Constância', 'cal', 'Rotina', [2, 5, 10, 30], 'Estude em {n} dias diferentes'],
  ['views', 'Explorador', 'search', 'Rotina', [3, 5, 7, 9], 'Visite {n} seções do app'],
  ['tema', 'Dia e Noite', 'moon', 'Rotina', [1, 3, 5, 10], 'Troque o tema {n} vez|Troque o tema {n} vezes'],
  ['cons', 'Conselheiro', 'spark', 'Guia', [1, 3, 5, 10], 'Peça conselhos {n} vez|Peça conselhos {n} vezes'],
  ['meta', 'Planejador', 'flag', 'Guia', [1, 3, 5, 10], 'Simule {n} meta|Simule {n} metas'],
  ['glo', 'Dicionário Vivo', 'book', 'Guia', [1, 5, 10, 20], 'Pesquise {n} termo no glossário|Pesquise {n} termos no glossário'],
  ['imp', 'Fiscal do Imposto', 'coin', 'Impostos', [1, 3, 5, 10], 'Calcule impostos {n} vez|Calcule impostos {n} vezes'],
  ['ufs', 'Viajante Fiscal', 'flag', 'Impostos', [2, 5, 10, 27], 'Veja o ICMS de {n} estados'],
  ['emp', 'Analista de Crédito', 'card', 'Crédito', [1, 3, 5, 10], 'Simule {n} empréstimo|Simule {n} empréstimos'],
  ['empr', 'Detetive dos Juros', 'eye', 'Crédito', [1, 2, 3, 5], 'Identifique {n} empréstimo não recomendado|Identifique {n} empréstimos não recomendados'],
  ['troca', 'Negociador', 'shield', 'Crédito', [1, 2, 3, 5], 'Encontre {n} troca de dívida que compensa|Encontre {n} trocas de dívida que compensam'],
  ['ava', 'Estilista', 'user', 'Avatar', [1, 2, 3, 5], 'Salve o avatar {n} vez|Salve o avatar {n} vezes'],
  ['mat', 'Curioso', 'link', 'Materiais', [1, 3, 5, 10], 'Abra {n} material do professor|Abra {n} materiais do professor'],
  ['col', 'Colecionador', 'medal', 'Coleção', [5, 15, 30, 60], 'Conquiste {n} medalhas']
];

const st = (ctx) => ({ ...STATS_VAZIO, ...(ctx.st || {}) });
export const stv = (ctx, k) => {
  if (k === 'pts') return ctx.pts || 0;
  if (k === 'lic') return (ctx.concl || []).length;
  if (k === 'atv') return Object.keys(ctx.feitas || {}).length;
  const v = st(ctx)[k];
  return Array.isArray(v) ? v.length : v || 0;
};
export const ganhouProf = (ctx, m) => { const f = (ctx.feitas || {})[m.atv]; return !!f && f.best / f.tot >= 0.7; };

const modOk = (ctx, id) => {
  if (!(ctx.concl || []).includes(id)) return false;
  const L = (ctx.visiveis || []).filter((a) => a.ref === id);
  return !L.length || L.some((a) => { const f = (ctx.feitas || {})[a.id]; return f && f.best / f.tot >= 0.7; });
};

export const AUTO = [];
MT.forEach(([k, n, i, cat, th, d]) => {
  const [s1, pl] = d.split('|');
  th.forEach((t, j) => AUTO.push({ id: k + j, k, nome: n + ' ' + ['I', 'II', 'III', 'IV'][j], tier: j, ic: i, cat, meta: t, desc: (t === 1 ? s1 : pl || s1).replace('{n}', t) }));
});
MODS.forEach((m) => AUTO.push({ id: 'mod' + m.id, nome: 'Mestre: ' + m.t.replace(/^(Noções Básicas de |Entendendo o |Introdução aos |Estratégias de )/, ''), tier: 2, ic: m.ic, cat: 'Módulos', desc: `Conclua a lição "${m.t}" e faça 70% ou mais no quiz do módulo, quando houver`, fn: (c) => modOk(c, m.id) }));
[
  ['primeiro', 'Primeiro Passo', 'flag', 0, 'Entre no FinanceQuest pela primeira vez', (c) => st(c).login >= 1],
  ['mad', 'Madrugador', 'sun', 1, 'Estude antes das 8h da manhã', (c) => st(c).mad > 0],
  ['cor', 'Coruja', 'moon', 1, 'Estude depois das 22h', (c) => st(c).cor > 0],
  ['fds', 'Fim de Semana Produtivo', 'cal', 1, 'Estude num sábado ou domingo', (c) => st(c).fds > 0],
  ['emdia', 'Tudo em Dia', 'check', 2, 'Conclua todas as atividades liberadas para sua turma', (c) => (c.visiveis || []).length > 0 && c.visiveis.every((a) => (c.feitas || {})[a.id])],
  ['mestre', 'Mestre Financeiro', 'trophy', 3, 'Conclua as 6 lições e gabarite pelo menos um quiz', (c) => (c.concl || []).length >= 6 && st(c).perf > 0]
].forEach(([id, nome, ic, tier, desc, fn]) => AUTO.push({ id, nome, tier, ic, cat: 'Especiais', desc, fn }));

export const okM = (ctx, m) => (m.fn ? m.fn(ctx) : stv(ctx, m.k) >= m.meta);
export function autoE(ctx) {
  const base = AUTO.filter((m) => m.k !== 'col' && okM(ctx, m));
  const n = base.length + (ctx.profMed || []).filter((m) => ganhouProf(ctx, m)).length;
  return AUTO.filter((m) => (m.k === 'col' ? n >= m.meta : base.includes(m)));
}
export const nMed = (ctx) => autoE(ctx).length + (ctx.profMed || []).filter((m) => ganhouProf(ctx, m)).length;
export const progM = (ctx, m) =>
  m.k === 'col' ? autoE(ctx).filter((x) => x.k !== 'col').length + (ctx.profMed || []).filter((x) => ganhouProf(ctx, x)).length : m.k ? stv(ctx, m.k) : okM(ctx, m) ? 1 : 0;
