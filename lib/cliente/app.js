// FinanceQuest: interface (mobile first). Os dados vêm do servidor em /api/estado
// e toda mudança passa por /api/acao, que confere as permissões.
import { MODS, modBy, GLOSS, UFS_PADRAO, TAXAS_PADRAO, IBPT_REF } from '../conteudo.js';
import { AUTO, TIERS, CATC, autoE, okM, progM, nMed, ganhouProf } from '../medalhas.js';
import { estadoReal } from '../regras.js';

/* ---------- ícones ---------- */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-6h6v6"/>',
  book: '<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
  folder: '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
  medal: '<circle cx="12" cy="15" r="6"/><path d="M8 3l2.5 6.5M16 3l-2.5 6.5"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  out: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l-5-5 5-5M5 12h11"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  piggy: '<path d="M19 9c1 1 1.5 2 1.5 3.5 0 2-1 3.5-2.5 4.5V20h-3v-2h-4v2H8v-3a6 6 0 0 1-3-5c0-3.5 3.5-6 7.5-6 1.5 0 3 .3 4 .8L19 4z"/><circle cx="15.5" cy="10.5" r=".8"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.4-1-1.4-1.6-2.5-1.6-1.5 0-2.5.8-2.5 2s1 1.6 2.5 1.9 2.5.8 2.5 2-1 2-2.5 2c-1.2 0-2.2-.6-2.6-1.6M12 6v1.9M12 16.2V18"/>',
  flag: '<path d="M5 21V4h11l-1.5 4L16 12H5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h12L22 7H6"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  upload: '<path d="M12 16V4M6 10l6-6 6 6M4 20h16"/>',
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ls = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const nomeDe = (e) => e.split('@')[0].split(/[._-]/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
const brl = (v) => (+v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const pct = (x, d = 1) => (+x || 0).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d }) + '%';
const dataHora = (d) => (d ? new Date(d).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : '');

/* ---------- estado ---------- */
let D = { user: null }; // dados do servidor
const S = { auth: 'login', view: 'painel', arg: null, q: null, gtab: 'conselhos', fil: 'todas', dt: null, open: null, av: {}, draft: null, adraft: null, adv: null, msg: null, gq: '', mf: 'todas', email: '', resetTok: null, devCod: null, exp: 0, imp: { uf: 'PR', modo: 'nota', n: { v: 89.9, fed: 12.15, est: 17.53, mun: 0 }, a: { v: 100, icms: 19.5, pis: 9.25, ipi: 0, iss: 0 } }, emp: null, sim: null, icms: null, taxas: null, prod: null, conf: null, ocupado: false };
const app = () => document.getElementById('app');

/* ---------- comunicação com o servidor ---------- */
async function req(url, body, metodo = 'POST') {
  const fd = body instanceof FormData;
  const r = await fetch(url, { method: metodo, credentials: 'same-origin', headers: fd || body === undefined ? {} : { 'Content-Type': 'application/json' }, body: fd ? body : body === undefined ? undefined : JSON.stringify(body) });
  let j = {};
  try { j = await r.json(); } catch {}
  if (r.status === 401 && D.user) { D = { user: null }; S.auth = 'login'; S.msg = ['err', 'Sua sessão terminou. Entre de novo.']; render(); }
  if (!r.ok) throw new Error(j.erro || 'Algo deu errado. Tente de novo.');
  return j;
}
const acao = (tipo, dados) => req('/api/acao', { tipo, dados });
async function carregar() { D = await req('/api/estado', undefined, 'GET'); }
async function fazer(tipo, dados, msg) {
  if (S.ocupado) return null;
  S.ocupado = true;
  try { const r = await acao(tipo, dados); await carregar(); render(); if (msg) toast(typeof msg === 'function' ? msg(r) : msg); return r; }
  catch (e) { toast(e.message); return null; }
  finally { S.ocupado = false; }
}
// Registra uso das ferramentas (para as medalhas). Atualiza na hora e envia ao servidor.
function ev(k, v) {
  if (D.user?.papel !== 'aluno') return;
  const s = D.ctx.st;
  if (k === 'uf' || k === 'view') { const a = k === 'uf' ? 'ufs' : 'views'; s[a] = s[a] || []; if (s[a].includes(v)) return; s[a].push(v); }
  else s[k] = (s[k] || 0) + 1;
  acao('evento', { k, v }).catch(() => {});
  checkMed();
}

/* ---------- toast e janelas ---------- */
let tt;
function toast(m) { const t = document.getElementById('toast'); if (!t) return; t.textContent = m; t.style.display = 'block'; clearTimeout(tt); tt = setTimeout(() => (t.style.display = 'none'), 3600); }
let sheetFn = null;
function openSheet(fn) { sheetFn = fn; drawSheet(); }
function drawSheet() { const l = document.getElementById('layer'); if (!sheetFn) { l.innerHTML = ''; return; } l.innerHTML = `<div id="ov"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${sheetFn()}</div></div>`; }
function closeSheet() { sheetFn = null; drawSheet(); }
const shH = (t) => `<div class="sh-h"><h2>${t}</h2><button class="ib" data-a="close" aria-label="Fechar">${ic('x')}</button></div>`;
// Confirmação em dois toques para apagar coisas
function confirma(el, chave) {
  if (S.conf !== chave) { S.conf = chave; el.innerHTML = 'Toque de novo para confirmar'; el.classList.add('dng'); setTimeout(() => { if (S.conf === chave) S.conf = null; }, 4000); return false; }
  S.conf = null; return true;
}

/* ---------- LGPD ---------- */
const POL = `<div class="pol"><h3>Quais dados usamos</h3><p>Nome, e-mail institucional, turma, pontos, medalhas e respostas das atividades. Nada além do necessário para o app funcionar.</p><h3>Para quê</h3><p>Para você acessar sua conta, acompanhar seu progresso e para o professor da sua turma acompanhar o aprendizado.</p><h3>Quem vê</h3><p>Você vê só os seus dados. O professor vê o desempenho dos alunos das turmas dele. O ranking é anônimo: mostra só as 4 primeiras posições da turma, sem nomes.</p><h3>Cookies</h3><p>Usamos apenas cookies essenciais (manter você conectado e lembrar suas escolhas). Não há cookies de publicidade.</p><h3>Seus direitos</h3><p>Pela LGPD (Lei 13.709/2018) você pode pedir acesso, correção ou exclusão dos seus dados pela escola.</p></div>`;
function drawCons() {
  const l = document.getElementById('cons-l');
  if (ls.get('fq_consent')) { l.innerHTML = ''; return; }
  l.innerHTML = `<div id="cons"><div class="card" role="dialog" aria-modal="true" aria-labelledby="ct"><div class="row" style="margin-bottom:8px">${ic('shield')}<h3 id="ct" style="margin:0">Privacidade e cookies</h3></div><p class="mute" style="font-size:15px">O FinanceQuest usa só cookies essenciais e os dados mínimos para funcionar (nome, e-mail institucional e progresso), conforme a LGPD. Nada é vendido nem usado para publicidade.</p><div class="row"><button class="btn ghost sm" data-a="pol">Ler a política</button><span class="sp"></span><button class="btn pri" data-a="aceito">${ic('check')} Aceitar e continuar</button></div></div></div>`;
}

/* ---------- desenhos ---------- */
const AV = { pele: ['#f6d3b3', '#e0ac84', '#b97a56', '#7a4a2e'], cabelo: ['#2b1d14', '#5b3a20', '#c98a3a', '#e8c66a', '#4a5fd0'], estilo: ['Curto', 'Longo', 'Cacheado'], aces: ['Nenhum', 'Óculos', 'Boné', 'Fone'], fundo: ['#5ab4e5', '#f2b544', '#38c98b', '#f07a6b', '#8a9bb8'] };
function avSVG(a, cls = 'av') {
  a = a || { pele: 1, cabelo: 0, estilo: 0, aces: 0, fundo: 0 };
  const sk = AV.pele[a.pele], hc = AV.cabelo[a.cabelo], bg = AV.fundo[a.fundo];
  const hair = a.estilo == 2 ? [34, 42, 50, 58, 66].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 24 : 28}" r="9" fill="${hc}"/>`).join('') + `<circle cx="31" cy="36" r="7" fill="${hc}"/><circle cx="69" cy="36" r="7" fill="${hc}"/>` : `<path d="M29 44Q29 21 50 21Q71 21 71 44Q65 31 50 31Q35 31 29 44z" fill="${hc}"/>` + (a.estilo == 1 ? `<rect x="27" y="36" width="8" height="30" rx="4" fill="${hc}"/><rect x="65" y="36" width="8" height="30" rx="4" fill="${hc}"/>` : '');
  const ac = ['', `<g fill="none" stroke="#10213a" stroke-width="2.2"><circle cx="42" cy="46" r="6"/><circle cx="58" cy="46" r="6"/><path d="M48 46h4"/></g>`, `<path d="M28 34Q30 17 50 17Q70 17 72 34z" fill="#10213a"/><path d="M50 32h30q-4 5-12 5H50z" fill="#10213a"/>`, `<path d="M27 46Q27 18 50 18Q73 18 73 46" fill="none" stroke="#10213a" stroke-width="4"/><rect x="23" y="40" width="8" height="14" rx="3" fill="#10213a"/><rect x="69" y="40" width="8" height="14" rx="3" fill="#10213a"/>`][a.aces];
  return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="${bg}"/><path d="M20 100Q22 72 50 70Q78 72 80 100z" fill="#10213a" opacity=".85"/><circle cx="50" cy="46" r="20" fill="${sk}"/>${hair}<circle cx="43" cy="47" r="2.2" fill="#10213a"/><circle cx="57" cy="47" r="2.2" fill="#10213a"/><path d="M43 55q7 5 14 0" stroke="#10213a" stroke-width="2.2" fill="none" stroke-linecap="round"/>${ac}</svg>`;
}
const HERO = `<svg viewBox="0 0 360 230" role="img" aria-label="Moedas, cofrinho e gráfico subindo"><rect x="24" y="186" width="312" height="3" rx="1.5" fill="currentColor" opacity=".15"/><g fill="#5ab4e5"><rect x="40" y="140" width="30" height="46" rx="6" opacity=".45"/><rect x="82" y="116" width="30" height="70" rx="6" opacity=".6"/><rect x="124" y="88" width="30" height="98" rx="6" opacity=".8"/><rect x="166" y="56" width="30" height="130" rx="6"/></g><path d="M44 128 96 100l40-20 52-42" fill="none" stroke="#f2b544" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="m172 34 18 2-4 17" fill="none" stroke="#f2b544" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g><ellipse cx="282" cy="180" rx="34" ry="9" fill="#c98a12"/><rect x="248" y="164" width="68" height="16" fill="#e8a020"/><ellipse cx="282" cy="164" rx="34" ry="9" fill="#f2b544"/><rect x="248" y="148" width="68" height="16" fill="#e8a020"/><ellipse cx="282" cy="148" rx="34" ry="9" fill="#f6c766"/><rect x="248" y="132" width="68" height="16" fill="#e8a020"/><ellipse cx="282" cy="132" rx="34" ry="9" fill="#ffd97f"/><text x="282" y="137" text-anchor="middle" font-size="14" font-weight="800" fill="#7a4d00" font-family="Inter,sans-serif">R$</text></g><g transform="translate(232 40)"><ellipse cx="50" cy="44" rx="44" ry="34" fill="#f39bb0"/><circle cx="88" cy="40" r="12" fill="#f39bb0"/><circle cx="92" cy="38" r="2" fill="#7a2c40"/><circle cx="92" cy="44" r="2" fill="#7a2c40"/><path d="M30 14 22 0l18 8z" fill="#e8809a"/><rect x="38" y="6" width="22" height="5" rx="2.5" fill="#7a2c40"/><rect x="22" y="70" width="10" height="16" rx="4" fill="#e8809a"/><rect x="62" y="70" width="10" height="16" rx="4" fill="#e8809a"/><circle cx="70" cy="34" r="3" fill="#10213a"/></g><circle cx="250" cy="26" r="11" fill="#f2b544"/><text x="250" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#7a4d00" font-family="Inter,sans-serif">$</text></svg>`;

const STAR = (() => { const p = []; for (let i = 0; i < 24; i++) { const a = (Math.PI * 2 * i) / 24 - Math.PI / 2, r = i % 2 ? 22 : 27; p.push((32 + r * Math.cos(a)).toFixed(1) + ',' + (35 + r * Math.sin(a)).toFixed(1)); } return `<polygon points="${p.join(' ')}"/>`; })();
function mSVG(m, on) {
  const T = TIERS[m.tier], c = T[1], k = T[2], r = CATC[m.cat] || '#5ab4e5';
  const sh = [`<circle cx="32" cy="35" r="24"/>`, `<polygon points="32,9 55,22 55,48 32,61 9,48 9,22"/>`, STAR, `<polygon points="32,5 59,35 32,63 5,35"/>`][m.tier];
  return `<svg viewBox="0 0 64 64" class="ms${on ? '' : ' lk'}" aria-hidden="true"><path d="M19 1h11l4 15H23zM34 1h11l-4 15H30z" fill="${r}"/><g fill="${c}" stroke="${k}" stroke-width="2">${sh}</g><circle cx="32" cy="35" r="14" fill="${on ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.04)'}"/><g transform="translate(22 25) scale(.8333)" fill="none" stroke="${k}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${P[m.ic]}</g></svg>`;
}

/* ---------- medalhas (aluno) ---------- */
let prevE = null;
const ctx = () => D.ctx;
function idsGanhos() { const c = ctx(); return autoE(c).map((m) => m.id).concat(c.profMed.filter((m) => ganhouProf(c, m)).map((m) => m.id)); }
function checkMed() {
  if (D.user?.papel !== 'aluno') return;
  const ids = idsGanhos();
  if (prevE) {
    const nw = ids.filter((x) => !prevE.has(x));
    if (nw.length) { const m = AUTO.find((x) => x.id === nw[0]) || ctx().profMed.find((x) => x.id === nw[0]); setTimeout(() => toast(`Nova medalha: ${m.nome}${nw.length > 1 ? ` e mais ${nw.length - 1}` : ''}!`), 700); }
  }
  prevE = new Set(ids);
}
function medGrid(L, comCtx) {
  const ganhos = comCtx ? new Set(autoE(ctx()).map((x) => x.id)) : null;
  return `<div class="mg">${L.map((m) => { const on = !comCtx || ganhos.has(m.id); return `<button class="mi ${on ? '' : 'off'}" data-a="medInfo" data-v="${m.id}">${mSVG(m, on)}<span>${esc(m.nome)}</span>${comCtx && !on && m.meta ? `<i class="mp"><i style="width:${Math.min(100, (progM(ctx(), m) / m.meta) * 100)}%"></i></i>` : ''}</button>`; }).join('')}</div>`;
}

/* ---------- AUTENTICAÇÃO ---------- */
const voltar = (v = 'login') => `<button class="btn ghost sm" data-a="au" data-v="${v}" style="margin-bottom:12px">${ic('back')} Voltar</button>`;
function auth() {
  const art = `<div class="auth-art"><div class="logo">${ic('piggy')} FinanceQuest</div><h1>Aprenda a cuidar do seu dinheiro jogando.</h1><p>Lições, quizzes, pontos e medalhas de educação financeira para o 1º, 2º e 3º ano do ensino médio.</p><div style="color:#e8eef8">${HERO.replace('<svg', '<svg class="big"')}</div></div>`;
  const m = S.msg ? `<div class="${S.msg[0]}">${esc(S.msg[1])}</div>` : '';
  const pw = (n, l, ac = 'current-password') => `<label for="${n}">${l}</label><div class="pw"><input id="${n}" name="${n}" type="password" autocomplete="${ac}" required minlength="6" maxlength="100"><button type="button" data-a="ver" data-v="${n}" aria-label="Mostrar senha">${ic('eye')}</button></div>`;
  let f = '';
  if (S.auth === 'login') f = `<h2>Entrar</h2><p class="mute">Use seu e-mail institucional.</p><form data-f="login"><label for="em">E-mail</label><input id="em" name="email" type="email" autocomplete="email" required value="${esc(S.email)}">${pw('senha', 'Senha')}${m}<button class="btn pri full" style="margin-top:18px">Entrar ${ic('arrow')}</button></form>
  <div class="links"><button class="lk" data-a="au" data-v="esqueci">Esqueci minha senha</button><button class="lk" data-a="au" data-v="primeiro">Primeiro acesso do aluno</button><button class="lk" data-a="au" data-v="cadastro">Sou professor: criar conta</button></div>`;
  if (S.auth === 'esqueci') f = `${voltar()}<h2>Recuperar senha</h2><p class="mute">Enviaremos um código de 6 dígitos para o seu e-mail. Ele vale por 10 minutos e só pode ser usado uma vez.</p><form data-f="esqueci"><label for="em">E-mail</label><input id="em" name="email" type="email" required value="${esc(S.email)}">${m}<button class="btn pri full" style="margin-top:18px">${ic('mail')} Enviar código</button></form>`;
  if (S.auth === 'codigo') f = `${voltar('esqueci')}<h2>Digite o código</h2><p class="mute">Se ${esc(S.email)} estiver cadastrado, um código foi enviado. Confira também a caixa de spam.</p>
  ${S.devCod ? `<div class="inbox"><b>Modo de desenvolvimento</b><br>O e-mail não está configurado, então o código aparece aqui: <b style="font-size:18px;letter-spacing:.15em">${S.devCod}</b></div>` : ''}
  <form data-f="codigo"><label for="cd">Código</label><input id="cd" name="code" class="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required><p class="hint row">${ic('clock')}<span>Expira em <b id="cdt">--:--</b></span></p>${m}<button class="btn pri full" style="margin-top:14px">Validar código</button></form>
  <div class="links"><button class="lk" data-a="reenviar">Reenviar código</button></div>`;
  if (S.auth === 'nova') f = `<h2>Nova senha</h2><p class="mute">Código validado. Crie uma senha com pelo menos 6 caracteres.</p><form data-f="nova">${pw('n1', 'Nova senha', 'new-password')}${pw('n2', 'Confirmar senha', 'new-password')}${m}<button class="btn pri full" style="margin-top:18px">Salvar nova senha</button></form>`;
  if (S.auth === 'primeiro') f = `${voltar()}<h2>Primeiro acesso</h2><p class="mute">Seu professor já cadastrou seu e-mail na turma. Crie sua senha para entrar.</p><form data-f="primeiro"><label for="em">E-mail institucional</label><input id="em" name="email" type="email" required>${pw('n1', 'Crie uma senha', 'new-password')}${pw('n2', 'Confirmar senha', 'new-password')}${m}<button class="btn pri full" style="margin-top:18px">Ativar minha conta</button></form>`;
  if (S.auth === 'cadastro') f = `${voltar()}<h2>Cadastro do professor</h2><p class="mute">Depois de entrar, você cria suas turmas e cadastra os alunos.</p><form data-f="cadastro"><label for="nm">Nome</label><input id="nm" name="nome" required autocomplete="name" maxlength="80"><label for="em">E-mail</label><input id="em" name="email" type="email" required>${pw('n1', 'Senha', 'new-password')}${pw('n2', 'Confirmar senha', 'new-password')}${m}<button class="btn pri full" style="margin-top:18px">Criar conta</button></form>`;
  return `<div class="auth">${art}<div class="auth-f">${f}</div></div>`;
}

/* ---------- MOLDURA ---------- */
const NAV = { aluno: [['painel', 'home', 'Painel'], ['licoes', 'book', 'Lições'], ['quizzes', 'target', 'Quizzes'], ['avatar', 'user', 'Avatar'], ['guia', 'spark', 'Guia Financeiro'], ['recompensas', 'trophy', 'Recompensas']],
  prof: [['painel', 'home', 'Painel'], ['turmas', 'users', 'Turmas'], ['assuntos', 'folder', 'Assuntos'], ['atividades', 'clip', 'Atividades'], ['medalhas', 'medal', 'Medalhas'], ['desempenho', 'chart', 'Desempenho'], ['dados', 'db', 'Dados do sistema']] };
const BOT = { aluno: [['painel', 'home', 'Painel'], ['licoes', 'book', 'Lições'], ['quizzes', 'target', 'Quizzes'], ['recompensas', 'trophy', 'Prêmios']], prof: [['painel', 'home', 'Painel'], ['turmas', 'users', 'Turmas'], ['assuntos', 'folder', 'Assuntos'], ['atividades', 'clip', 'Atividades']] };
const TIT = { painel: 'Painel', licoes: 'Lições', licao: 'Lição', quizzes: 'Quizzes', quiz: 'Quiz', avatar: 'Avatar', guia: 'Guia Financeiro', recompensas: 'Recompensas', perfil: 'Perfil', turmas: 'Turmas', assuntos: 'Assuntos', atividades: 'Atividades', medalhas: 'Medalhas', desempenho: 'Desempenho', dados: 'Dados do sistema' };
const ativo = (v) => ({ licao: 'licoes', quiz: 'quizzes' })[v] || v;
function shell(c) {
  const u = D.user, r = u.papel, cur = ativo(S.view), dark = document.documentElement.dataset.fq !== 'light';
  const sideL = NAV[r].map(([v, i, l]) => `<button class="nv ${cur === v ? 'on' : ''}" data-a="go" data-v="${v}">${ic(i)}${l}</button>`).join('');
  const bot = BOT[r].map(([v, i, l]) => `<button class="nv ${cur === v ? 'on' : ''}" data-a="go" data-v="${v}" aria-label="${l}">${ic(i)}<span>${l}</span></button>`).join('');
  const inBot = BOT[r].some((b) => b[0] === cur);
  return `<div class="shell"><aside class="side"><div class="logo">${ic('piggy')} FinanceQuest</div>${sideL}<span class="sp"></span><button class="nv ${cur === 'perfil' ? 'on' : ''}" data-a="go" data-v="perfil">${ic('user')}Perfil</button><button class="nv" data-a="sair">${ic('out')}Sair</button></aside>
  <div><header class="top"><span class="logo lg">${ic('piggy')}</span><span class="ttlm">${TIT[S.view]}</span><button class="ib" data-a="tema" aria-label="Alternar tema claro ou escuro">${ic(dark ? 'sun' : 'moon')}</button><button class="ib" data-a="go" data-v="perfil" aria-label="Perfil">${r === 'aluno' ? avSVG(u.avatar) : ic('user')}</button></header><main>${c}</main></div>
  <nav class="bot" aria-label="Menu">${bot}<button class="nv ${!inBot ? 'on' : ''}" data-a="mais" aria-label="Mais opções">${ic('more')}<span>Mais</span></button></nav></div>`;
}
function maisSheet() {
  const r = D.user.papel, rest = NAV[r].filter((n) => !BOT[r].some((b) => b[0] === n[0]));
  return shH('Mais') + `<div class="more">${rest.map(([v, i, l]) => `<button class="nv" data-a="go" data-v="${v}">${ic(i)}${l}</button>`).join('')}<button class="nv" data-a="go" data-v="perfil">${ic('user')}Perfil</button><button class="nv" data-a="tema">${ic('moon')}Modo claro / escuro</button><button class="nv" data-a="sair" style="color:var(--bad)">${ic('out')}Sair</button></div>`;
}
const ph = (i, t, d) => `<div class="ph"><h1 class="ttl" style="font-size:clamp(24px,6vw,34px)">${ic(i)}${t}</h1>${d ? `<p>${d}</p>` : ''}</div>`;

/* ---------- ALUNO ---------- */
function vPainelA() {
  const u = D.user, c = ctx(), nx = MODS.find((m) => !c.concl.includes(m.id));
  const F = [['book', 'Lições Interativas', 'Participe de módulos divertidos de educação financeira.', 'licoes'], ['target', 'Quizzes Gamificados', 'Teste seus conhecimentos e ganhe pontos.', 'quizzes'], ['user', 'Personalização de Avatar', 'Personalize seu personagem único.', 'avatar'], ['spark', 'Guia Financeiro', 'Conselhos, impostos da sua compra e simulador de empréstimo.', 'guia'], ['trophy', 'Recompensas', 'Seus pontos, medalhas e o ranking anônimo.', 'recompensas']];
  return `<p class="mute" style="margin-bottom:10px">Olá, ${esc(u.nome.split(' ')[0])}${D.turma ? ' · Turma ' + esc(D.turma.nome) : ''}</p>${D.turma ? '' : `<div class="inbox">Você ainda não está em nenhuma turma. Peça ao seu professor para cadastrar o seu e-mail.</div>`}<section class="hero"><div class="hero-t"><h1>Bem-vindo ao <span>FinanceQuest!</span></h1><p>Sua aventura para dominar o dinheiro começa agora. Explore lições, faça quizzes e torne-se um gênio financeiro!</p><button class="btn amb" data-a="go" data-v="licoes">Começar a aprender ${ic('arrow')}</button></div><div class="hero-art">${HERO}</div></section>
  <section class="stats"><div class="st">${ic('coin')}<b>${c.pts}</b><span>pontos</span></div><div class="st">${ic('book')}<b>${c.concl.length}/6</b><span>lições</span></div><div class="st">${ic('medal')}<b>${nMed(c)}</b><span>medalhas</span></div></section>
  ${nx ? `<button class="cont" data-a="lic" data-v="${nx.id}">${ic('flag')}<span class="sp"><small class="mute">Continue de onde parou</small><br><b>${nx.t}</b></span>${ic('arrow')}</button>` : ''}
  <div class="grid g3">${F.map(([i, t, d, v]) => `<div class="card fc"><div class="row"><span class="ico">${ic(i)}</span><h3 style="margin:0">${t}</h3></div><p>${d}</p><button class="btn sm" data-a="go" data-v="${v}">Ir para ${t} ${ic('arrow')}</button></div>`).join('')}</div>`;
}
const matCard = (a) => `<div class="card mat"><h3>${esc(a.titulo)}</h3><p class="mute" style="font-size:15px">${esc(a.desc)}</p>${a.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${ic('link')}<span><b>${esc(l.tipo)}</b><br><small class="mute">${esc(l.url)}</small></span></a>`).join('')}${a.arquivos.map((f) => `<a href="/api/arquivos/${f.id}" target="_blank" rel="noopener">${ic('file')}<span>${esc(f.nome)}</span></a>`).join('')}</div>`;
function vLicoes() {
  const c = ctx().concl;
  return ph('book', 'Lições Interativas', 'Mergulhe nos módulos sobre orçamento, poupança, investimento e muito mais! Toque em um módulo para começar.') +
    `<div class="card" style="margin-bottom:16px"><div class="row" style="margin-bottom:8px"><b>Seu progresso</b><span class="sp"></span><span class="mute">${c.length} de ${MODS.length} módulos</span></div><div class="bar"><i style="width:${(c.length / MODS.length) * 100}%"></i></div></div>
  <div class="grid g3">${MODS.map((m) => `<button class="card mod" data-a="lic" data-v="${m.id}"><div class="band" style="background:${m.c}">${ic(m.ic)}${c.includes(m.id) ? `<span class="chip">${ic('check')} Concluída</span>` : ''}</div><div class="b"><h3>${m.t}</h3><p>${m.d}</p></div></button>`).join('')}</div>
  <h2 style="margin-top:28px">Materiais do professor</h2>${D.materiais.length ? `<div class="grid g2">${D.materiais.map(matCard).join('')}</div>` : '<p class="mute">Nenhum material enviado para sua turma ainda.</p>'}`;
}
function vLicao() {
  const m = modBy(S.arg); if (!m) return vLicoes();
  const done = ctx().concl.includes(m.id), qz = D.atividades.find((a) => a.ref === m.id && a.estado === 'publicada');
  return `<button class="btn ghost sm" data-a="go" data-v="licoes" style="margin-bottom:12px">${ic('back')} Lições</button>
  <div class="card" style="padding:0;overflow:hidden"><div class="band" style="background:${m.c};height:120px">${ic(m.ic)}</div><div style="padding:18px"><div class="row" style="margin-bottom:8px"><span class="chip pri">${m.tema}</span><span class="chip">BNCC ${m.bncc}</span></div><h1 style="font-size:clamp(24px,6vw,34px)">${m.t}</h1><p class="mute">${m.d}</p>
  ${m.s.map(([h, tx]) => `<div class="sec"><h3>${h}</h3><p style="margin:0">${tx}</p></div>`).join('')}
  <div class="grid g2" style="margin-top:18px">${done ? `<span class="btn" style="color:var(--ok)">${ic('check')} Lição concluída</span>` : `<button class="btn pri" data-a="concluir" data-v="${m.id}">${ic('check')} Concluir lição (+20 pts)</button>`}
  ${qz ? `<button class="btn amb" data-a="iniciar" data-v="${qz.id}">${ic('target')} Fazer o quiz: ${esc(qz.titulo)}</button>` : ''}</div></div></div>`;
}
function vQuizzes() {
  const L = D.atividades, f0 = ctx().feitas;
  return ph('target', 'Quizzes Gamificados', 'Teste seus conhecimentos financeiros com quizzes divertidos e envolventes. Ganhe pontos e medalhas!') +
    (L.length ? `<div class="grid g2">${L.map((a) => { const m = modBy(a.ref), f = f0[a.id], enc = a.estado === 'encerrada', md = ctx().profMed.find((x) => x.atv === a.id);
      return `<div class="card mod" style="cursor:default${enc ? ';opacity:.7' : ''}"><div class="band" style="background:${m?.c || '#3b8fd0'}">${ic(m?.ic || 'folder')}<span class="chip">${enc ? 'Encerrada' : f ? `Feita · ${f.best}/${f.tot}` : 'Nova'}</span></div><div class="b it"><h3 style="margin:0">${esc(a.titulo)}</h3><p>${esc(a.desc)}</p><p class="hint" style="margin:0">${a.nq} perguntas · ${a.pts} pts por acerto${md ? ` · medalha ${esc(md.nome)}` : ''}</p>
      ${enc ? `<span class="btn sm" aria-disabled="true">${ic('lock')} Prazo encerrado</span>` : `<button class="btn ${f ? '' : 'pri'} sm" data-a="iniciar" data-v="${a.id}">${f ? 'Refazer para treinar' : 'Começar'} ${ic('arrow')}</button>`}</div></div>`; }).join('')}</div>` : '<div class="card"><p class="mute" style="margin:0">Nenhum quiz liberado para sua turma ainda. Volte em breve!</p></div>');
}
function vQuiz() {
  const q = S.q; if (!q) return vQuizzes();
  if (q.fim) {
    const F = q.fim, pctA = F.ac / F.tot, md = F.medalha;
    return `<div class="card res"><div class="big">${F.ac}/${F.tot}</div><p class="mute">acertos em ${esc(q.titulo)}</p>
    <h2>${pctA >= 0.7 ? 'Mandou bem! Você dominou este desafio.' : pctA > 0 ? 'Bom começo! Cada tentativa ensina algo novo.' : 'Tudo bem errar: é assim que se aprende!'}</h2>
    <p>${F.ganhos != null ? (F.ganhos ? `Você ganhou <b style="color:var(--ok)">+${F.ganhos} pontos</b>.` : 'Continue praticando para somar pontos na próxima atividade.') : 'Você já recebeu os pontos desta atividade. Refazer serve para treinar e conquistar a medalha.'}</p>
    ${md ? (md.nova ? `<div class="medal"><span class="md">${ic(md.ic)}</span><b>Nova medalha: ${esc(md.nome)}</b><small>${esc(md.desc)}</small></div>` : md.tem ? `<p class="mute">Medalha ${esc(md.nome)} já conquistada.</p>` : `<p class="mute">Faça 70% ou mais para conquistar a medalha <b>${esc(md.nome)}</b>. Revise a lição e tente de novo!</p>`) : ''}
    <div class="grid g2" style="margin-top:16px"><button class="btn pri" data-a="go" data-v="recompensas">${ic('trophy')} Ver recompensas</button><button class="btn" data-a="go" data-v="quizzes">Voltar aos quizzes</button></div></div>`;
  }
  const Q = q.qs[q.i], r = q.r, fb = q.fb;
  return `<div class="qtop"><button class="ib" data-a="go" data-v="quizzes" aria-label="Sair do quiz">${ic('x')}</button><div class="bar sp"><i style="width:${((q.i + (r != null ? 1 : 0)) / q.qs.length) * 100}%"></i></div><b>${q.i + 1}/${q.qs.length}</b></div>
  <p class="mute" style="margin:0">${esc(q.titulo)}</p><h2 style="font-size:21px">${esc(Q.p)}</h2>
  ${Q.o.map((o, j) => `<button class="op ${fb ? (j === fb.c ? 'ok' : j === r ? 'no' : '') : ''}" data-a="resp" data-v="${j}" ${r != null ? 'disabled' : ''}><b>${'ABCDEFGH'[j]}</b>${esc(o)}</button>`).join('')}
  ${fb ? `<div class="fb"><b style="color:${fb.certo ? 'var(--ok)' : 'var(--amb)'}">${fb.certo ? 'Certo! +' + q.pts + ' pts' : 'Quase!'}</b> ${esc(fb.e)}</div><button class="btn pri full" style="margin-top:14px" data-a="prox">${q.i + 1 < q.qs.length ? 'Próxima pergunta' : 'Ver resultado'} ${ic('arrow')}</button>` : ''}`;
}
function vAvatar() {
  const a = (S.av = S.av.pele != null ? S.av : { ...(D.user.avatar || { pele: 1, cabelo: 0, estilo: 0, aces: 0, fundo: 0 }) });
  const sw = (k, arr) => `<div class="opts">${arr.map((c, i) => `<button class="sw ${a[k] == i ? 'on' : ''}" style="background:${c}" data-a="avs" data-v="${k}:${i}" aria-label="${k} ${i + 1}"></button>`).join('')}</div>`;
  const op = (k, arr) => `<div class="opts">${arr.map((c, i) => `<button class="opt ${a[k] == i ? 'on' : ''}" data-a="avs" data-v="${k}:${i}">${c}</button>`).join('')}</div>`;
  return ph('user', 'Personalização de Avatar', 'Crie seu personagem único. Ele aparece no topo do app.') + `<div class="grid g2"><div class="card" style="display:grid;place-items:center;padding:24px">${avSVG(a, '').replace('<svg', '<svg style="width:min(240px,60vw);height:auto"')}</div>
  <div class="card"><label>Tom de pele</label>${sw('pele', AV.pele)}<label>Cor do cabelo</label>${sw('cabelo', AV.cabelo)}<label>Cabelo</label>${op('estilo', AV.estilo)}<label>Acessório</label>${op('aces', AV.aces)}<label>Fundo</label>${sw('fundo', AV.fundo)}<button class="btn pri full" style="margin-top:20px" data-a="avsalvar">${ic('check')} Salvar avatar</button></div></div>`;
}

/* ---------- GUIA ---------- */
const FONTE = (t, d) => `<div class="src">${ic('clock')}<span class="sp"><b>${t}</b><br><small class="mute">${d}</small></span><button class="btn sm" data-a="atualizar">Atualizar</button></div>`;
const UFS = () => S.icms?.ufs || UFS_PADRAO;
const ufBy = (u) => UFS().find((x) => x[0] === u) || UFS().find((x) => x[0] === 'PR');
const TX = () => S.taxas?.valor || TAXAS_PADRAO;
async function carregarDados(forcar) {
  try {
    const [t, i] = await Promise.all([!S.taxas || forcar ? req('/api/dados/taxas', undefined, 'GET') : S.taxas, !S.icms || forcar ? req('/api/dados/icms', undefined, 'GET') : S.icms]);
    S.taxas = t; S.icms = i;
    if (!S.emp) S.emp = { mod: 'pessoal', tx: +(+TX().am.pessoal).toFixed(2), v: 2000, n: 12, renda: 1600, outras: 0, fin: 'comprar', atual: 0 };
    if (S.view === 'guia') render();
  } catch (e) { toast('Não foi possível carregar os dados agora: ' + e.message); }
}
function vGuia() {
  if (!S.taxas || !S.icms) { carregarDados(); return ph('spark', 'Guia de Finanças Pessoais', 'Carregando dados atualizados…'); }
  const T = [['conselhos', 'Conselhos'], ['impostos', 'Impostos'], ['emprestimo', 'Empréstimo'], ['simulador', 'Metas'], ['glossario', 'Glossário']];
  let c = '';
  if (S.gtab === 'impostos') c = vImp();
  if (S.gtab === 'emprestimo') c = vEmp();
  if (S.gtab === 'conselhos') {
    const g = S.adv || {};
    c = `<div class="card"><form data-f="guia"><label for="g1">Descrição do cenário</label><textarea id="g1" name="cen" maxlength="1200" placeholder="Ex.: Quero economizar para um notebook, mas também tenho despesas mensais com celular e saídas.">${esc(g.cen || '')}</textarea><p class="hint">Conte sua situação financeira atual ou um desafio específico.</p>
    <label for="g2">Seus objetivos financeiros</label><input id="g2" name="obj" maxlength="400" placeholder="Ex.: Economizar R$ 500 em 6 meses" value="${esc(g.obj || '')}"><div class="grid g2"><div><label for="g3">Sua idade</label><input id="g3" name="idade" type="number" min="12" max="25" value="${esc(g.idade || 16)}"></div><div><label for="g4">Renda mensal (aprox. R$)</label><input id="g4" name="renda" type="number" min="0" step="10" value="${esc(g.renda || 0)}"><p class="hint">Valor que você ganha ou recebe por mês.</p></div></div>
    <button class="btn pri full" style="margin-top:14px">${ic('spark')} Obter conselhos</button></form></div>${g.carregando ? '<p class="note">Pensando nos seus conselhos…</p>' : ''}${g.out ? `<div class="grid" style="margin-top:14px">${g.out.map(([h, t]) => `<div class="card adv"><h3>${esc(h)}</h3><p style="margin:0">${esc(t)}</p></div>`).join('')}<p class="note">${g.fonte === 'ia' ? 'Conselhos gerados por IA. Confira com um adulto de confiança antes de decidir.' : 'Conselhos gerados pelas regras do FinanceQuest.'}</p></div>` : ''}`;
  }
  if (S.gtab === 'simulador') c = `<div class="card"><form data-f="sim"><div class="grid g2"><div><label for="s1">Quanto quer juntar (R$)</label><input id="s1" name="v" type="number" min="1" value="${S.sim?.v || 1200}"></div><div><label for="s2">Em quantos meses</label><input id="s2" name="n" type="number" min="1" max="120" value="${S.sim?.n || 8}"></div><div><label for="s3">Já tenho guardado (R$)</label><input id="s3" name="j" type="number" min="0" value="${S.sim?.j || 100}"></div><div><label for="s4">Rendimento ao mês (%)</label><input id="s4" name="r" type="number" min="0" step="0.01" value="${S.sim?.r ?? +(((1 + TX().selic / 100) ** (1 / 12) - 1) * 85).toFixed(2)}"></div></div><p class="hint">O rendimento sugerido é a Selic atual já descontado o Imposto de Renda de 15%.</p><button class="btn pri full" style="margin-top:12px">${ic('chart')} Simular</button></form><div id="simr">${simOut()}</div></div>`;
  if (S.gtab === 'glossario') c = `<div class="card"><label for="gs">Buscar termo</label><input id="gs" type="search" value="${esc(S.gq)}" placeholder="Ex.: juros"><div id="gl">${glossLista()}</div></div>`;
  return ph('spark', 'Guia de Finanças Pessoais', 'Conselhos, quanto você paga de imposto, se um empréstimo vale a pena, metas e glossário.') + `<div class="tabs">${T.map(([k, l]) => `<button class="btn sm ${S.gtab === k ? 'on' : ''}" data-a="gtab" data-v="${k}">${l}</button>`).join('')}</div>${c}`;
}
const glossLista = () => { const q = S.gq.toLowerCase(), L = GLOSS.filter((g) => (g[0] + g[1]).toLowerCase().includes(q)); return L.map(([t, d]) => `<div class="lst" style="display:block;padding:12px 0"><b>${t}</b><br><span class="mute" style="font-size:15px">${d}</span></div>`).join('') || '<p class="mute">Nenhum termo encontrado.</p>'; };
function simOut() {
  const s = S.sim; if (!s) return '';
  const r = s.r / 100, n = s.n, fvj = s.j * Math.pow(1 + r, n), fat = r ? (Math.pow(1 + r, n) - 1) / r : n, pm = Math.max(0, (s.v - fvj) / fat);
  const pts = [1, Math.ceil(n / 4), Math.ceil(n / 2), Math.ceil((3 * n) / 4), n].filter((x, i, a) => a.indexOf(x) === i).map((k) => [k, s.j * Math.pow(1 + r, k) + pm * (r ? (Math.pow(1 + r, k) - 1) / r : k)]);
  return `<div style="margin-top:18px"><p class="mute" style="margin:0">Guarde por mês</p><p style="font-size:34px;font-weight:800;color:var(--pri);margin:0 0 10px">${brl(pm)}</p>${pts.map(([k, v]) => `<div class="rk" style="grid-template-columns:70px minmax(0,1fr) 96px"><span class="mute">Mês ${k}</span><div class="bar"><i style="width:${Math.min(100, (v / s.v) * 100)}%;background:var(--pri)"></i></div><span style="text-align:right">${brl(v)}</span></div>`).join('')}<p class="hint">Simulação com rendimento fixo, só para planejar.</p></div>`;
}

/* impostos: busca de produto. Primeiro direto do navegador (tabelasfiscais libera CORS); se falhar, pelo servidor (BrasilAPI). */
const TFB = 'https://tabelasfiscais.com.br/api/v1';
const comTempo = (url, ms) => fetch(url, { signal: AbortSignal.timeout(ms) }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
const palavra = (q) => new RegExp('(^|[^a-zà-ú])' + q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[.*+?^${}()|[\]\\]/g, ''), 'i');
const semAcento = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
async function buscarProdutos(q) {
  let L = [];
  try { const j = await comTempo(`${TFB}/ncm/buscar?q=${encodeURIComponent(q)}`, 7000); L = (j.resultados || []).filter((x) => String(x.codigo_num || x.codigo).replace(/\D/g, '').length === 8).map((x) => ({ codigo: x.codigo, descricao: x.descricao })); } catch {}
  if (!L.length) L = (await req('/api/dados/produto?q=' + encodeURIComponent(q), undefined, 'GET')).resultados;
  const re = palavra(q), bons = L.filter((x) => re.test(semAcento(x.descricao)));
  return (bons.length ? bons : L).slice(0, 15);
}
async function detalheProduto(codigo) {
  try {
    const j = await comTempo(`${TFB}/ncm/${encodeURIComponent(codigo)}`, 7000);
    return { codigo: j.codigo, descricao: j.descricao, ipi: j.ipi ? { aliquota: j.ipi.aliquota, desde: j.ipi.vigente_desde, fonte: j.ipi.fonte } : null, ii: j.ii ? { aliquota: j.ii.aliquota, fonte: j.ii.fonte } : null };
  } catch { return req('/api/dados/produto?ncm=' + encodeURIComponent(codigo), undefined, 'GET'); }
}
/* impostos */
const IMPP = { loja: { pis: 9.25, ipi: 0, iss: 0 }, serv: { icms: 0, pis: 3.65, ipi: 0, iss: 5 } };
function vImp() {
  const I = S.imp, m = I.modo, U = ufBy(I.uf);
  let f, out;
  const nf = (n, l, v, st = '0.01') => `<div><label for="i-${n}">${l}</label><input id="i-${n}" name="${n}" type="number" step="${st}" min="0" value="${v}"></div>`;
  if (m === 'nota') { const d = I.n; f = `<form data-f="impn"><p class="hint" style="margin-top:0">Toda nota ou cupom fiscal traz no rodapé "Tributos aproximados: Federal R$ … Estadual R$ … Municipal R$ …" (Lei 12.741/2012). Copie os valores aqui.</p>${nf('v', 'Total pago (R$)', d.v)}<div class="grid g3">${nf('fed', 'Federal (R$)', d.fed)}${nf('est', 'Estadual (R$)', d.est)}${nf('mun', 'Municipal (R$)', d.mun)}</div><p class="hint">Os valores iniciais são um exemplo.</p><button class="btn pri full" style="margin-top:12px">${ic('search')} Ver o preço real</button></form>`; out = impOut(d.v, d.fed, d.est, d.mun); }
  else { const d = I.a, t = impA(d); f = `<form data-f="impa"><div class="row" style="margin-bottom:4px"><button class="btn sm" data-a="impp" data-v="loja">Produto em loja (${U[0]})</button><button class="btn sm" data-a="impp" data-v="serv">Serviço</button></div>${nf('v', 'Preço final (R$)', d.v)}<div class="grid g2">${nf('icms', 'ICMS (estadual) %', d.icms, '0.1')}${nf('pis', 'PIS + Cofins (federal) %', d.pis, '0.01')}${nf('ipi', 'IPI (federal) %', d.ipi, '0.1')}${nf('iss', 'ISS (municipal) %', d.iss, '0.1')}</div><p class="hint">ICMS em ${U[1]}: ${pct(U[2])} na regra geral${U[3] ? ` (${U[3]})` : ''}. PIS + Cofins: 9,25% (lucro real) ou 3,65% (lucro presumido). ISS: de 2% a 5%, conforme a cidade. O IPI de cada produto você pesquisa logo abaixo.</p><button class="btn pri full" style="margin-top:12px">${ic('search')} Calcular</button></form><p class="hint">Aqui entram só os impostos da última venda. O valor da nota (tabela IBPT) soma os impostos de toda a cadeia, por isso costuma ser maior.</p>`; out = impOut(d.v, t.fed, t.est, t.mun); }
  const quem = [['Federal', '#f2b544', 'IPI, PIS, Cofins, Imposto de Importação e IOF. O dinheiro vai para a União.'], ['Estadual', '#f07a6b', `ICMS. Em ${U[1]}, ${pct(U[2])} na regra geral${U[3] ? ` (${U[3]})` : ''}; itens essenciais, como a cesta básica, pagam menos.`], ['Municipal', '#38c1c7', 'ISS, cobrado sobre serviços (de 2% a 5%). Em produtos comprados em loja, o municipal costuma ser R$ 0,00.']];
  const tb = UFS().slice().sort((a, b) => b[2] - a[2]);
  const P0 = S.prod;
  return FONTE('ICMS dos 27 estados · IPI da Receita Federal', `ICMS: ${esc(S.icms.fonte || 'legislação estadual')}${S.icms.atualizado_em ? ' · atualizado em ' + dataHora(S.icms.atualizado_em) : ''}. IPI: consultado na hora.`) +
  `<div class="card"><label for="uf-sel" style="margin-top:0">Seu estado</label><select id="uf-sel">${UFS().map((u) => `<option value="${u[0]}" ${u[0] === I.uf ? 'selected' : ''}>${u[1]} (${u[0]})</option>`).join('')}</select><div class="tabs" style="margin-top:14px">${[['nota', 'Da minha nota fiscal'], ['ali', 'Simular por alíquota']].map(([k, l]) => `<button class="btn sm ${m === k ? 'on' : ''}" data-a="impm" data-v="${k}">${l}</button>`).join('')}</div>${f}</div><div id="impr">${out}</div>
  <div class="card" style="margin-top:14px"><h3>Pesquisar produto</h3><p class="hint" style="margin-top:0">Veja o IPI e o imposto de importação em vigor para o produto, direto da tabela da Receita Federal.</p><form data-f="prod" class="row"><input name="q" placeholder="Ex.: celular, tênis, chocolate" style="flex:1" value="${esc(P0?.q || '')}" minlength="2" required><button class="btn sm pri">${ic('search')} Buscar</button></form>
  ${P0?.carregando ? '<p class="note">Consultando…</p>' : ''}${P0?.erro ? `<p class="err">${esc(P0.erro)}</p>` : ''}
  ${P0?.det ? `<div class="card" style="margin-top:12px;background:var(--card2)"><b>${esc(P0.det.descricao)}</b><p class="hint" style="margin:2px 0 8px">NCM ${esc(P0.det.codigo)}</p><div class="kp" style="margin-top:0"><div><span class="mute">IPI (federal)</span><b>${P0.det.ipi ? (isNaN(parseFloat(P0.det.ipi.aliquota)) ? 'Não tributado' : pct(parseFloat(P0.det.ipi.aliquota))) : '—'}</b></div><div><span class="mute">Imposto de importação</span><b>${P0.det.ii ? (isNaN(parseFloat(P0.det.ii.aliquota)) ? esc(P0.det.ii.aliquota) : pct(parseFloat(P0.det.ii.aliquota))) : '—'}</b></div></div>${P0.det.semAliquota ? '<p class="hint">A tabela de alíquotas não respondeu agora. Tente de novo em alguns minutos ou consulte em <a href="https://tabelasfiscais.com.br/tipi" target="_blank" rel="noopener">tabelasfiscais.com.br/tipi</a>.</p>' : ''}<p class="hint">${P0.det.ipi?.desde ? 'IPI em vigor desde ' + esc(P0.det.ipi.desde) + '. ' : ''}Fonte: ${esc(P0.det.ipi?.fonte || 'TIPI / Receita Federal')}. O imposto de importação só vale para produtos trazidos de fora.</p>${P0.det.ipi && !isNaN(parseFloat(P0.det.ipi.aliquota)) ? `<button class="btn sm" data-a="usarIpi" data-v="${parseFloat(P0.det.ipi.aliquota)}">Usar este IPI no cálculo</button>` : ''}</div>` : ''}
  ${P0?.res && !P0.det ? `<div style="margin-top:8px">${P0.res.map((x) => `<button class="lst" style="width:100%;background:none;border:0;border-bottom:1px solid var(--line);color:var(--ink);text-align:left;cursor:pointer" data-a="ncm" data-v="${esc(x.codigo)}"><span class="sp">${esc(x.descricao)}</span><span class="mute" style="font-size:13px">${esc(x.codigo)}</span></button>`).join('') || '<p class="mute">Nada encontrado. Tente outra palavra.</p>'}</div>` : ''}${P0?.det ? `<button class="lk" data-a="ncmVoltar">Ver outros resultados</button>` : ''}</div>
  <div class="card" style="margin-top:14px"><h3>Quem cobra cada imposto</h3>${quem.map(([t, c, d]) => `<div class="lst" style="align-items:flex-start;padding:10px 0"><span class="dot" style="background:${c};margin-top:5px"></span><span><b>${t}</b><br><span class="mute" style="font-size:15px">${d}</span></span></div>`).join('')}
  <div class="inbox" style="margin-bottom:0"><b>Reforma tributária</b><br>Em 2026 a nota também mostra a CBS (0,9%, federal) e o IBS (0,1%, metade para o estado e metade para o município), só como teste: quem cumpre as obrigações não paga. A partir de 2027, PIS e Cofins dão lugar à CBS, e até 2033 o ICMS e o ISS viram IBS.</div></div>
  <details class="card" style="margin-top:14px"><summary><b>ICMS nos 27 estados</b> <span class="mute">· alíquota geral</span></summary>${tb.map((u) => `<div class="rk ${u[0] === I.uf ? 'me' : ''}" style="grid-template-columns:44px minmax(0,1fr) 62px"><span>${u[0]}</span><div class="bar"><i style="width:${(u[2] / 23) * 100}%"></i></div><span style="text-align:right">${pct(u[2])}</span></div>`).join('')}<p class="hint">Produtos específicos (combustível, energia, cesta básica) têm alíquotas próprias em cada estado.</p></details>
  <div class="card" style="margin-top:14px"><h3>Quanto de imposto tem em…</h3><p class="hint" style="margin-top:0">Carga total média estimada pela tabela IBPT (De Olho no Imposto).</p>${IBPT_REF.map(([n, p]) => `<div class="rk" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) 56px"><span style="font-weight:500">${n}</span><div class="bar"><i style="width:${p}%"></i></div><span style="text-align:right">${pct(p)}</span></div>`).join('')}</div>`;
}
const impA = (d) => { const v = d.v; return { fed: (v * d.pis) / 100 + (v * (d.ipi / 100)) / (1 + d.ipi / 100), est: (v * d.icms) / 100, mun: (v * d.iss) / 100 }; };
function impOut(v, fed, est, mun) {
  const t = fed + est + mun;
  if (!(v > 0) || t > v) return `<div class="card" style="margin-top:14px"><p class="err" style="margin:0">Confira os valores: os impostos não podem passar do total pago.</p></div>`;
  const real = v - t, P2 = (x) => (x / v) * 100, sg = [['Preço real, sem impostos', real, 'var(--pri)'], ['Federal', fed, '#f2b544'], ['Estadual', est, '#f07a6b'], ['Municipal', mun, '#38c1c7']];
  return `<div class="card" style="margin-top:14px"><p class="mute" style="margin:0">De ${brl(v)} pagos, foram em impostos</p><p style="font-size:34px;font-weight:800;margin:0;color:var(--amb)">${brl(t)} <span style="font-size:18px;color:var(--mute);font-weight:600">(${pct(P2(t))})</span></p>
  <div class="stk">${sg.filter((s) => s[1] > 0).map((s) => `<i style="width:${P2(s[1])}%;background:${s[2]}"></i>`).join('')}</div>
  ${sg.map((s) => `<div class="lst"><span class="dot" style="background:${s[2]}"></span><span class="sp">${s[0]}</span><b>${brl(s[1])}</b><span class="mute" style="width:58px;text-align:right">${pct(P2(s[1]))}</span></div>`).join('')}
  <p class="hint">De cada R$ 100 gastos nesta compra, ${brl(P2(t))} foram para os governos.</p></div>`;
}

/* empréstimo */
const credL = () => { const a = TX().am; return [['inss', 'Consignado INSS (teto legal)', TX().tetoInss ?? 1.85], ['privado', 'Consignado para trabalhador CLT', a.privado], ['pessoal', 'Crédito pessoal sem consignado', a.pessoal], ['cheque', 'Cheque especial', a.cheque], ['parc', 'Cartão de crédito parcelado', a.parc], ['rot', 'Cartão de crédito rotativo', a.rot], ['outra', 'Outra (digite a taxa)', null]]; };
const credTx = (id) => { const c = credL().find((x) => x[0] === id); return c && c[2] != null ? +(+c[2]).toFixed(2) : null; };
const FIN = [['emerg', 'Emergência ou conta essencial'], ['trocar', 'Trocar uma dívida mais cara'], ['comprar', 'Comprar algo (celular, moto, roupa…)'], ['investir', 'Investir em estudo ou negócio']];
function vEmp() {
  const d = S.emp, nf = (n, l, v, st = '0.01', x = '') => `<div><label for="e-${n}">${l}</label><input id="e-${n}" name="${n}" type="number" step="${st}" min="0" value="${v}" ${x}></div>`;
  return FONTE('Juros: Banco Central (SGS) · Selic: Copom', `Referência ${esc(TX().ref)}${S.taxas.atualizado_em ? ' · conferido em ' + dataHora(S.taxas.atualizado_em) : ''}. Atualiza sozinho todo dia.`) + `<div class="card"><form data-f="emp"><label for="em-mod">Tipo de crédito</label><select id="em-mod" name="mod">${credL().map((c) => `<option value="${c[0]}" ${d.mod === c[0] ? 'selected' : ''}>${c[1]}${c[2] != null ? ` · ${pct(c[2], 2)} ao mês` : ''}</option>`).join('')}</select>
  <div class="grid g2">${nf('tx', 'Juros (% ao mês)', d.tx, '0.01', 'required')}${nf('v', 'Valor que você precisa (R$)', d.v, '1', 'required')}${nf('n', 'Prazo (meses)', d.n, '1', 'required max="120"')}${nf('renda', 'Sua renda mensal (R$)', d.renda, '1')}${nf('outras', 'Parcelas que já paga por mês (R$)', d.outras, '1')}</div>
  <label for="em-fin">Para que é o empréstimo?</label><select id="em-fin" name="fin">${FIN.map(([k, l]) => `<option value="${k}" ${d.fin === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
  <div id="em-at" style="display:${d.fin === 'trocar' ? 'block' : 'none'}">${nf('atual', 'Juros da dívida atual (% ao mês)', d.atual, '0.01')}</div>
  <p class="hint">Taxas médias do Banco Central e teto legal do consignado INSS. Cada banco cobra diferente: use a taxa e o CET da proposta. Os valores iniciais são um exemplo.</p>
  <button class="btn pri full" style="margin-top:12px">${ic('chart')} Vale a pena?</button></form></div><div id="empr">${empOut()}</div>`;
}
function empCalc(d) {
  const V = d.v, n = Math.max(1, Math.round(d.n)), i = d.tx / 100, ann = (r, k) => (r > 0 ? (1 - Math.pow(1 + r, -k)) / r : k);
  const p0 = V / ann(i, n); let s = V, iofd = 0;
  for (let k = 1; k <= n; k++) { const a = p0 - s * i; s -= a; iofd += a * 0.000082 * Math.min(30 * k, 365); }
  const iof = V * 0.0038 + iofd, pmt = (V + iof) / ann(i, n), tot = pmt * n;
  let lo = 0, hi = 3; for (let t = 0; t < 90; t++) { const m = (lo + hi) / 2; if (pmt * ann(m, n) > V) lo = m; else hi = m; }
  const cet = (lo + hi) / 2, selM = Math.pow(1 + TX().selic / 100, 1 / 12) - 1, rm = selM * 0.85, meses = Math.ceil(Math.log(1 + (V * rm) / pmt) / Math.log(1 + rm));
  return { n, pmt, tot, iof, custo: tot - V, cet, cetA: Math.pow(1 + cet, 12) - 1, comp: d.renda > 0 ? (pmt + d.outras) / d.renda : null, meses, selM };
}
function empOut() {
  const d = S.emp; if (!d || !(d.v > 0) || !(d.tx > 0) || !(d.n > 0)) return '';
  const r = empCalc(d), R = []; let lv = 0; const up = (x) => { lv = Math.max(lv, x); };
  if (r.comp == null) { up(1); R.push(['amb', 'Informe sua renda para saber se a parcela cabe no orçamento.']); }
  else if (r.comp > 0.4) { up(2); R.push(['bad', `As parcelas somariam ${pct(r.comp * 100, 0)} da sua renda. Acima de 40%, o risco de atrasar e virar bola de neve é alto.`]); }
  else if (r.comp > 0.3) { up(1); R.push(['amb', `As parcelas somariam ${pct(r.comp * 100, 0)} da sua renda. O recomendado é ficar em até 30%.`]); }
  else R.push(['ok', `As parcelas somariam ${pct(r.comp * 100, 0)} da sua renda, dentro dos 30% recomendados.`]);
  if (d.mod === 'rot' || d.mod === 'cheque') { up(2); R.push(['bad', 'Rotativo e cheque especial são para poucos dias, não para pegar empréstimo. Com essa taxa a dívida cresce muito rápido.']); }
  if (d.fin === 'trocar') { if (d.atual > 0) { if (d.atual > r.cet * 100) R.push(['ok', `A troca compensa: você sai de ${pct(d.atual, 2)} para ${pct(r.cet * 100, 2)} ao mês (CET). Só não volte a usar a dívida antiga.`]); else { up(2); R.push(['bad', `A troca não compensa: o CET (${pct(r.cet * 100, 2)} ao mês) não é menor que os juros que você já paga (${pct(d.atual, 2)}).`]); } } else { up(1); R.push(['amb', 'Informe os juros da dívida atual para comparar.']); } }
  if (d.fin === 'comprar') { up(1); R.push(['amb', `Para compras, juntar dinheiro sai mais barato: guardando ${brl(r.pmt)} por mês, você teria o valor em ${r.meses} ${r.meses > 1 ? 'meses' : 'mês'} (contra ${r.n} meses pagando parcelas) e não pagaria ${brl(r.custo)} de juros e IOF.`]); }
  if (d.fin === 'investir') { if (r.cet > 0.03) up(1); R.push([r.cet > 0.03 ? 'amb' : 'ok', `O estudo ou negócio precisa trazer mais de ${pct(r.cet * 100, 2)} ao mês de retorno só para pagar o empréstimo.`]); }
  if (d.fin === 'emerg' && lv < 2) R.push(['ok', 'Em emergência, procure a menor taxa (o consignado costuma ser a mais barata) e, depois, monte uma reserva para não precisar de novo.']);
  R.push(['pri', `Para comparar: a Selic está em ${pct(TX().selic, 2)} ao ano (${pct(r.selM * 100, 2)} ao mês). Esse crédito custa ${(r.cet / r.selM).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} vezes isso.`]);
  S.lastLv = lv; S.lastTroca = d.fin === 'trocar' && d.atual > r.cet * 100;
  const V = [['Viável', 'ok', 'check'], ['Atenção', 'amb', 'clock'], ['Não recomendado', 'bad', 'x']][lv], c = r.comp != null ? Math.min(100, r.comp * 100) : 0;
  return `<div class="card" style="margin-top:14px"><div class="row"><span class="chip ${V[1]}" style="font-size:16px;padding:8px 14px">${ic(V[2])} ${V[0]}</span></div>
  <div class="kp">${[['Parcela', brl(r.pmt)], ['Total pago', brl(r.tot)], ['Juros + IOF', brl(r.custo)], ['CET', `${pct(r.cet * 100, 2)} a.m.<br><small class="mute">${pct(r.cetA * 100, 1)} a.a.</small>`]].map(([l, v]) => `<div><span class="mute">${l}</span><b>${v}</b></div>`).join('')}</div>
  <div class="stk"><i style="width:${(d.v / r.tot) * 100}%;background:var(--pri)"></i><i style="width:${(r.custo / r.tot) * 100}%;background:var(--bad)"></i></div><p class="hint" style="margin-top:0"><span class="dot" style="background:var(--pri);display:inline-block;vertical-align:-2px"></span> ${brl(d.v)} que você recebe · <span class="dot" style="background:var(--bad);display:inline-block;vertical-align:-2px"></span> ${brl(r.custo)} de juros e IOF (IOF: ${brl(r.iof)})</p>
  ${r.comp != null ? `<p style="margin:14px 0 6px;font-weight:600">Quanto da renda fica comprometido</p><div class="bar cm"><i style="width:${c}%;background:${r.comp > 0.4 ? 'var(--bad)' : r.comp > 0.3 ? 'var(--amb)' : 'var(--ok)'}"></i><s></s></div><p class="hint" style="margin-top:4px">${pct(r.comp * 100, 0)} da renda · a marca indica o limite recomendado de 30%</p>` : ''}
  <div style="margin-top:12px">${R.map(([k, t]) => `<div class="why ${k}">${t}</div>`).join('')}</div>
  <p class="hint">Simulação educativa pela tabela Price, com IOF de 0,38% + 0,0082% ao dia (até 365 dias), financiado junto. Seguros e tarifas podem aumentar o CET.</p></div>`;
}

/* ---------- RECOMPENSAS ---------- */
function vRecomp() {
  const c = ctx(), rk = D.ranking || [], mx = rk[0] || 1;
  const A = new Set(autoE(c).map((m) => m.id)), vis = c.profMed, got = A.size + vis.filter((m) => ganhouProf(c, m)).length, tot = AUTO.length + vis.length, f = S.mf;
  const flt = (m) => f === 'todas' || (f === 'ganhas') === A.has(m.id), cats = [...new Set(AUTO.map((m) => m.cat))], tv = vis.filter((m) => f === 'todas' || (f === 'ganhas') === ganhouProf(c, m));
  return ph('trophy', 'Recompensas', 'Seus pontos, suas medalhas e o ranking anônimo da turma.') +
    `<div class="card" style="display:flex;align-items:center;gap:14px;margin-bottom:14px"><span style="color:var(--amb)">${ic('coin').replace('class="i', 'style="width:46px;height:46px" class="i')}</span><div><b style="font-size:34px;line-height:1">${c.pts}</b><br><span class="mute">pontos acumulados</span></div></div>
  ${D.turma ? `<div class="card"><h2>Ranking anônimo · ${esc(D.turma.nome)}</h2><p class="hint" style="margin-top:0">Só as 4 primeiras posições, sem nomes. O mais importante é a sua evolução!</p>${rk.map((p, i) => `<div class="rk"><span>${i + 1}º lugar</span><div class="bar"><i style="width:${(p / mx) * 100}%"></i></div><span style="text-align:right">${p} pts</span></div>`).join('')}</div>` : ''}
  <div class="card" style="margin-top:14px"><div class="row"><h2 class="sp" style="margin:0">Medalhas</h2><b>${got} de ${tot}</b></div><div class="bar" style="margin:10px 0 14px"><i style="width:${(got / tot) * 100}%;background:var(--amb)"></i></div>
  <div class="tabs">${[['todas', 'Todas'], ['ganhas', 'Conquistadas'], ['faltam', 'Por conquistar']].map(([k, l]) => `<button class="btn sm ${f === k ? 'on' : ''}" data-a="mf" data-v="${k}">${l}</button>`).join('')}</div>
  ${tv.length ? `<h3>Do professor</h3><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr))">${tv.map((m) => { const g = ganhouProf(c, m); return `<div class="medal ${g ? '' : 'lock'}"><span class="md">${ic(g ? m.ic : 'lock')}</span><b style="font-size:14px">${esc(m.nome)}</b><small>${g ? esc(m.desc) : `70% em ${esc(D.atividades.find((a) => a.id === m.atv)?.titulo || 'uma atividade')}`}</small></div>`; }).join('')}</div>` : ''}
  ${cats.map((ct) => { const L = AUTO.filter((m) => m.cat === ct && flt(m)); return L.length ? `<h3 style="margin-top:16px">${ct}</h3>${medGrid(L, true)}` : ''; }).join('')}</div>
  <div class="card" style="margin-top:14px"><h2>Histórico de pontos</h2>${D.pontos.map((p) => `<div class="hist"><span class="sp"><b style="color:var(--ink);font-size:15px">${esc(p.origem)}</b><br><span class="mute" style="font-size:14px">${esc(p.ref)} · ${p.data}</span></span><b>+${p.pts}</b></div>`).join('') || '<p class="mute">Seus pontos aparecem aqui.</p>'}</div>`;
}

function vPerfil() {
  const u = D.user;
  return ph('user', 'Perfil', '') + `<div class="grid g2"><div class="card" style="display:flex;gap:16px;align-items:center">${u.papel === 'aluno' ? avSVG(u.avatar, '').replace('<svg', '<svg style="width:84px;height:84px;flex:none"') : `<span style="width:72px;height:72px;border-radius:50%;display:grid;place-items:center;background:var(--card2);color:var(--pri);flex:none">${ic('users')}</span>`}<div><h2 style="margin:0">${esc(u.nome)}</h2><p class="mute" style="margin:2px 0;overflow-wrap:anywhere">${esc(u.email)}</p><span class="chip pri">${u.papel === 'aluno' ? 'Aluno' + (D.turma ? ' · ' + esc(D.turma.nome) : '') : 'Professor'}</span></div></div>
  <div class="card"><h3>Alterar senha</h3><form data-f="trocar"><label for="p0">Senha atual</label><input id="p0" name="a" type="password" required autocomplete="current-password"><label for="p1">Nova senha</label><input id="p1" name="n" type="password" minlength="6" required autocomplete="new-password"><div id="pm"></div><button class="btn pri full" style="margin-top:14px">Salvar</button></form></div></div>
  <button class="btn dng full" style="margin-top:16px" data-a="sair">${ic('out')} Sair da conta</button>`;
}

/* ---------- PROFESSOR ---------- */
const EST = { rascunho: ['Rascunho', ''], publicada: ['Publicada', 'ok'], agendada: ['Agendada', 'amb'], encerrada: ['Encerrada', 'pri'], arquivada: ['Arquivada', 'bad'] };
const chipE = (a) => { const k = estadoReal(a); return `<span class="chip ${EST[k][1]}">${EST[k][0]}</span>`; };
const nomeT = (id) => D.turmas?.find((t) => t.id === id)?.nome || '?';
const refNome = (r) => modBy(r)?.t || D.assuntos?.find((a) => 'as' + a.id === r)?.titulo || '—';

function vPainelP() {
  const A = D.atividades, nal = D.turmas.reduce((s, t) => s + t.alunos.length, 0), cnt = (k) => A.filter((a) => estadoReal(a) === k).length;
  return `<p class="mute" style="margin-bottom:6px">Olá, ${esc(D.user.nome)}</p>` + ph('home', 'Painel do professor', 'Crie conteúdo, publique atividades e acompanhe suas turmas.') +
    `<section class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="st">${ic('users')}<b>${D.turmas.length}</b><span>turmas · ${nal} alunos</span></div><div class="st">${ic('clip')}<b>${cnt('publicada')}</b><span>atividades publicadas</span></div><div class="st">${ic('edit')}<b>${cnt('rascunho')}</b><span>rascunhos</span></div><div class="st">${ic('cal')}<b>${cnt('agendada')}</b><span>agendadas</span></div></section>
  ${D.turmas.length ? '' : `<div class="inbox">Comece criando sua primeira turma e cadastrando os e-mails dos alunos.</div>`}
  <div class="grid g3" style="margin-bottom:18px"><button class="btn pri" data-a="novaAtv">${ic('plus')} Nova atividade</button><button class="btn" data-a="novoAss">${ic('folder')} Novo assunto</button><button class="btn" data-a="novaTurma">${ic('users')} Nova turma</button></div>
  <div class="card"><h2>Atividades recentes</h2>${A.slice(-5).reverse().map((a) => `<div class="lst"><span class="sp"><b>${esc(a.titulo)}</b><br><span class="mute" style="font-size:14px">${a.turmas.map(nomeT).join(', ')}</span></span>${chipE(a)}</div>`).join('') || '<p class="mute">Nenhuma atividade ainda.</p>'}<button class="btn ghost sm" data-a="go" data-v="atividades" style="margin-top:8px">Ver todas ${ic('arrow')}</button></div>`;
}
function vTurmas() {
  return ph('users', 'Turmas', 'Cada turma vê só o que for destinado a ela. Cadastre os alunos pelo e-mail institucional.') + `<button class="btn pri" data-a="novaTurma" style="margin-bottom:14px">${ic('plus')} Nova turma</button><div class="grid g2">${D.turmas.map((t) => { const o = S.open === t.id; return `<div class="card it"><div class="row"><span class="sp"><h3 style="margin:0">${esc(t.nome)}</h3><span class="mute" style="font-size:14px">${t.serie}º ano · ${t.alunos.length} alunos</span></span><button class="ib" data-a="edTurma" data-v="${t.id}" aria-label="Editar turma">${ic('edit')}</button></div>
  <button class="btn sm" data-a="abrir" data-v="${t.id}">${o ? 'Fechar lista' : 'Ver alunos e cadastrar'}</button>
  ${o ? `<div>${t.alunos.map((a) => `<div class="lst"><span class="sp" style="overflow-wrap:anywhere"><b style="font-size:15px">${esc(nomeDe(a.email))}</b><br><span class="mute" style="font-size:13px">${esc(a.email)}</span></span>${a.ativo ? '<span class="chip ok">Ativo</span>' : '<span class="chip">Pendente</span>'}<button class="ib" data-a="rmAluno" data-v="${t.id}|${esc(a.email)}" aria-label="Remover aluno">${ic('trash')}</button></div>`).join('') || '<p class="mute">Nenhum aluno ainda.</p>'}
  <form data-f="alunos" style="margin-top:10px"><input type="hidden" name="t" value="${t.id}"><label for="al${t.id}">Adicionar alunos</label><textarea id="al${t.id}" name="emails" placeholder="Um ou mais e-mails, separados por vírgula ou linha"></textarea><p class="hint">Use o e-mail institucional. O aluno ativa a conta em "Primeiro acesso do aluno".</p><div id="am${t.id}">${S.amsg?.t === t.id ? S.amsg.html : ''}</div><button class="btn pri full" style="margin-top:10px">${ic('plus')} Adicionar</button></form></div>` : ''}</div>`; }).join('') || '<p class="mute">Nenhuma turma ainda.</p>'}</div>`;
}
function turmaSheet(id) {
  const t = D.turmas.find((x) => x.id === +id) || { nome: '', serie: 1 };
  return shH(id ? 'Editar turma' : 'Nova turma') + `<form data-f="turma"><input type="hidden" name="id" value="${id || ''}"><label for="tn">Nome da turma</label><input id="tn" name="nome" required maxlength="40" value="${esc(t.nome)}" placeholder="Ex.: 1º B"><label>Série</label><div class="grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[1, 2, 3].map((s) => `<label class="ck" style="margin:0"><input type="radio" name="serie" value="${s}" ${t.serie == s ? 'checked' : ''}>${s}º ano</label>`).join('')}</div><button class="btn pri full" style="margin-top:18px">Salvar turma</button></form>${id ? `<button class="btn ghost full" style="margin-top:10px" data-a="rmTurma" data-v="${id}">${ic('trash')} Excluir turma</button>` : ''}`;
}
function vAssuntos() {
  return ph('folder', 'Assuntos', 'Os 6 módulos do FinanceQuest já vêm prontos. Crie também seus próprios assuntos com links e arquivos.') + `<button class="btn pri" data-a="novoAss" style="margin-bottom:14px">${ic('plus')} Novo assunto</button>
  <h2>Meus assuntos</h2>${D.assuntos.length ? `<div class="grid g2">${D.assuntos.map((a) => `<div class="card it"><h3 style="margin:0">${esc(a.titulo)}</h3><p class="mute" style="font-size:15px;margin:0">${esc(a.desc)}</p><div class="row">${a.turmas.map((t) => `<span class="chip pri">${esc(nomeT(t))}</span>`).join('')}<span class="chip">${ic('link')} ${a.links.length}</span><span class="chip">${ic('file')} ${a.arquivos.length}</span></div><div class="acts"><button class="btn sm" data-a="edAss" data-v="${a.id}">${ic('edit')} Editar</button><button class="btn sm" data-a="rmAss" data-v="${a.id}">${ic('trash')} Excluir</button></div></div>`).join('')}</div>` : '<p class="mute">Nenhum assunto próprio ainda.</p>'}
  <h2 style="margin-top:24px">Módulos prontos</h2><div class="grid g3">${MODS.map((m) => `<div class="card row"><span style="width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:${m.c};color:#fff;flex:none">${ic(m.ic)}</span><span class="sp"><b>${m.t}</b><br><span class="mute" style="font-size:13px">${m.tema} · ${m.bncc}</span></span></div>`).join('')}</div>`;
}
const turmasPick = (sel, key) => `<label>Para quais turmas</label><div class="row" style="margin-bottom:8px">${[1, 2, 3].map((s) => `<button class="btn sm" data-a="serieSel" data-v="${key}:${s}">Todo o ${s}º ano</button>`).join('')}</div><div class="grid g3">${D.turmas.map((t) => `<label class="ck" style="margin:0"><input type="checkbox" data-${key}="${t.id}" ${sel.includes(t.id) ? 'checked' : ''}>${esc(t.nome)} <span class="mute" style="font-weight:400">(${t.serie}º)</span></label>`).join('') || '<p class="mute">Crie uma turma primeiro.</p>'}</div>`;
function assSheet() {
  const d = S.adraft;
  return shH(d.id ? 'Editar assunto' : 'Novo assunto') + `<label for="at">Título</label><input id="at" data-ad="titulo" maxlength="120" value="${esc(d.titulo)}" placeholder="Ex.: Juros no dia a dia"><label for="ad">Descrição</label><textarea id="ad" data-ad="desc" maxlength="2000">${esc(d.desc)}</textarea>
  <label for="ln">Links (YouTube, Google Drive, sites)</label><div class="row"><input id="ln" type="url" placeholder="https://..." style="flex:1"><button class="btn sm" data-a="addLink">${ic('plus')} Adicionar</button></div><div id="lerr"></div>
  ${d.links.map((l, i) => `<div class="fl">${ic('link')}<span class="sp" style="overflow-wrap:anywhere"><b>${esc(l.tipo)}</b> · ${esc(l.url)}</span><button class="ib" data-a="rmLink" data-v="${i}" aria-label="Remover link">${ic('x')}</button></div>`).join('')}
  <label for="fu">Arquivos (até 4 MB cada)</label><input id="fu" type="file" multiple data-files="1">
  ${d.arquivos.map((f) => `<div class="fl">${ic('file')}<span class="sp" style="overflow-wrap:anywhere">${esc(f.nome)}</span><button class="ib" data-a="rmArq" data-v="${f.id}" aria-label="Excluir arquivo">${ic('trash')}</button></div>`).join('')}
  ${d.novos.map((f, i) => `<div class="fl">${ic('upload')}<span class="sp" style="overflow-wrap:anywhere">${esc(f.name)} <span class="mute">(novo)</span></span><button class="ib" data-a="rmNovo" data-v="${i}" aria-label="Remover arquivo">${ic('x')}</button></div>`).join('')}
  ${turmasPick(d.turmas, 'adt')}<div id="aerr"></div><button class="btn pri full" style="margin-top:18px" data-a="salvarAss">${ic('check')} Salvar assunto</button>`;
}
function vAtividades() {
  const F = ['todas', 'rascunho', 'publicada', 'agendada', 'encerrada', 'arquivada'], L = D.atividades.filter((a) => S.fil === 'todas' || estadoReal(a) === S.fil);
  return ph('clip', 'Atividades', 'Crie, edite, duplique, agende, publique e arquive. O aluno nunca vê rascunhos.') + `<button class="btn pri" data-a="novaAtv" style="margin-bottom:14px">${ic('plus')} Nova atividade</button>
  <div class="tabs">${F.map((f) => `<button class="btn sm ${S.fil === f ? 'on' : ''}" data-a="fil" data-v="${f}">${f === 'todas' ? 'Todas' : EST[f][0]} (${f === 'todas' ? D.atividades.length : D.atividades.filter((a) => estadoReal(a) === f).length})</button>`).join('')}</div>
  <div class="grid g2">${L.map((a) => { const k = estadoReal(a), md = D.medalhas.find((m) => m.atv === a.id); return `<div class="card it"><div class="row"><h3 style="margin:0" class="sp">${esc(a.titulo)}</h3>${chipE(a)}</div><p class="mute" style="font-size:14px;margin:0">${esc(refNome(a.ref))} · ${a.qs.length} perguntas · ${a.turmas.map(nomeT).join(', ')}${k === 'agendada' ? ` · libera em ${dataHora(a.quando)}` : ''}${md ? ` · medalha ${esc(md.nome)}` : ''}</p>
  <div class="acts"><button class="btn sm" data-a="edAtv" data-v="${a.id}">${ic('edit')} Editar</button><button class="btn sm" data-a="dupAtv" data-v="${a.id}">${ic('copy')} Duplicar</button>${k === 'rascunho' || k === 'agendada' ? `<button class="btn sm pri" data-a="est" data-v="${a.id}:publicada">${ic('send')} Publicar</button>` : ''}${k === 'publicada' ? `<button class="btn sm" data-a="est" data-v="${a.id}:encerrada">${ic('lock')} Encerrar</button>` : ''}${k !== 'arquivada' ? `<button class="btn sm" data-a="est" data-v="${a.id}:arquivada">${ic('archive')} Arquivar</button>` : `<button class="btn sm" data-a="est" data-v="${a.id}:rascunho">${ic('back')} Restaurar</button>`}</div></div>`; }).join('') || '<p class="mute">Nada aqui.</p>'}</div>`;
}
const isoLocal = (d) => { if (!d) return ''; const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 16); };
function atvSheet() {
  const d = S.draft, refs = MODS.map((m) => [m.id, m.t + ' (pronto)']).concat(D.assuntos.map((a) => ['as' + a.id, a.titulo]));
  return shH(d.id ? 'Editar atividade' : 'Nova atividade') + `<label for="xt">Título</label><input id="xt" data-d="titulo" maxlength="120" value="${esc(d.titulo)}"><label for="xd">Descrição</label><input id="xd" data-d="desc" maxlength="600" value="${esc(d.desc)}">
  <label for="xr">Assunto</label><select id="xr" data-d="ref">${refs.map(([v, l]) => `<option value="${v}" ${d.ref === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>
  ${turmasPick(d.turmas, 'dt')}
  <div class="grid g2"><div><label for="xe">Estado</label><select id="xe" data-d="estado">${['rascunho', 'publicada', 'agendada', 'encerrada', 'arquivada'].map((k) => `<option value="${k}" ${d.estado === k ? 'selected' : ''}>${EST[k][0]}</option>`).join('')}</select></div><div><label for="xp">Pontos por acerto</label><input id="xp" type="number" min="1" max="100" data-d="pts" value="${d.pts}"></div></div>
  ${d.estado === 'agendada' ? `<label for="xq">Liberar em</label><input id="xq" type="datetime-local" data-d="quando" value="${esc(d.quando)}">` : ''}
  <h3 style="margin-top:20px">Perguntas</h3><p class="hint" style="margin-top:0">Marque a bolinha da alternativa correta.</p>
  ${d.qs.map((q, i) => `<div class="qbox"><div class="row"><b class="sp">Pergunta ${i + 1}</b>${d.qs.length > 1 ? `<button class="ib" data-a="rmQ" data-v="${i}" aria-label="Remover pergunta">${ic('trash')}</button>` : ''}</div><input data-qp="${i}" value="${esc(q.p)}" placeholder="Enunciado" maxlength="600" style="margin-top:8px">
  ${q.o.map((o, j) => `<div class="qo"><input type="radio" name="c${i}" data-qc="${i}-${j}" ${q.c === j ? 'checked' : ''} aria-label="Correta ${'ABCD'[j]}"><input data-qo="${i}-${j}" value="${esc(o)}" maxlength="300" placeholder="Alternativa ${'ABCD'[j]}"></div>`).join('')}
  <input data-qe="${i}" value="${esc(q.e)}" maxlength="600" placeholder="Explicação (aparece depois da resposta)" style="margin-top:8px"></div>`).join('')}
  <button class="btn full" style="margin-top:12px" data-a="addQ">${ic('plus')} Adicionar pergunta</button><div id="xerr"></div>
  <div class="grid g2" style="margin-top:16px"><button class="btn" data-a="salvarAtv" data-v="rascunho">Salvar como rascunho</button><button class="btn pri" data-a="salvarAtv" data-v="">${ic('check')} Salvar</button></div>`;
}
const MIC = ['star', 'trophy', 'coin', 'shield', 'flag', 'piggy', 'target', 'spark', 'trend', 'medal'];
function vMedalhas() {
  const cats = [...new Set(AUTO.map((m) => m.cat))];
  return ph('medal', 'Medalhas', 'Crie medalhas e vincule a atividades. Além delas, o sistema tem ' + AUTO.length + ' medalhas automáticas.') + `<button class="btn pri" data-a="novaMed" style="margin-bottom:14px">${ic('plus')} Nova medalha</button>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">${D.medalhas.map((m) => { const n = D.desemp.filter((x) => x.ganhosMed?.[m.id]).length; return `<div class="card medal"><span class="md">${ic(m.ic)}</span><b>${esc(m.nome)}</b><small>${esc(D.atividades.find((a) => a.id === m.atv)?.titulo || 'Sem atividade')}</small><small>${n} aluno(s) conquistaram</small><div class="acts" style="justify-content:center"><button class="ib" data-a="edMed" data-v="${m.id}" aria-label="Editar">${ic('edit')}</button><button class="ib" data-a="rmMed" data-v="${m.id}" aria-label="Excluir">${ic('trash')}</button></div></div>`; }).join('') || '<p class="mute">Nenhuma medalha própria ainda.</p>'}</div>
  <h2 style="margin-top:26px">Medalhas automáticas (${AUTO.length})</h2><p class="mute">O sistema entrega sozinho conforme o aluno estuda: ${cats.length} categorias em 4 níveis (bronze, prata, ouro e diamante). Nenhuma compara alunos.</p><div class="card">${cats.map((c) => `<h3 style="margin-top:10px">${c}</h3>${medGrid(AUTO.filter((m) => m.cat === c), false)}`).join('')}</div>`;
}
function medSheet(id) {
  const m = D.medalhas.find((x) => x.id === +id) || { nome: '', desc: '', ic: 'star', atv: '' };
  return shH(id ? 'Editar medalha' : 'Nova medalha') + `<form data-f="medalha"><input type="hidden" name="id" value="${id || ''}"><label for="mn">Nome</label><input id="mn" name="nome" required maxlength="60" value="${esc(m.nome)}"><label for="mdd">Descrição</label><input id="mdd" name="desc" maxlength="200" value="${esc(m.desc)}">
  <label>Ícone</label><div class="icp">${MIC.map((i) => `<label><input type="radio" name="ic" value="${i}" ${m.ic === i ? 'checked' : ''}><span>${ic(i)}</span></label>`).join('')}</div>
  <label for="ma">Vincular à atividade</label><select id="ma" name="atv" required><option value="">Escolha</option>${D.atividades.filter((a) => a.estado !== 'arquivada').map((a) => `<option value="${a.id}" ${m.atv === a.id ? 'selected' : ''}>${esc(a.titulo)}</option>`).join('')}</select><p class="hint">Conquistada ao concluir a atividade com 70% ou mais de acertos.</p><button class="btn pri full" style="margin-top:16px">Salvar medalha</button></form>`;
}
function vDesemp() {
  if (!D.turmas.length) return ph('chart', 'Desempenho', '') + '<p class="mute">Crie uma turma para acompanhar o desempenho.</p>';
  const t = D.turmas.find((x) => x.id === S.dt) || D.turmas[0], nvis = D.atividades.filter((a) => ['publicada', 'encerrada'].includes(estadoReal(a)) && a.turmas.includes(t.id)).length;
  const rows = D.desemp.filter((x) => x.turma === t.id).sort((a, b) => b.pts - a.pts);
  return ph('chart', 'Desempenho', 'Você vê o desempenho individual de cada aluno. Os alunos veem só os próprios pontos.') + `<div class="tabs">${D.turmas.map((x) => `<button class="btn sm ${x.id === t.id ? 'on' : ''}" data-a="dt" data-v="${x.id}">${esc(x.nome)}</button>`).join('')}</div>
  <div class="card"><table><thead><tr><th>Aluno</th><th>Pontos</th><th>Atividades</th><th>Medalhas</th></tr></thead><tbody>${rows.map((r) => `<tr class="cl" data-a="aluno" data-v="${esc(r.email)}" tabindex="0"><td><b style="font-size:15px">${esc(nomeDe(r.email))}</b>${r.ativo ? '' : '<br><span class="mute" style="font-size:13px">não ativou</span>'}</td><td>${r.pts}</td><td>${r.feitas}/${nvis}</td><td>${r.med}</td></tr>`).join('') || '<tr><td colspan="4" class="mute">Nenhum aluno nesta turma.</td></tr>'}</tbody></table><p class="hint">Toque em um aluno para ver o histórico.</p></div>`;
}
function vDados() {
  if (!S.taxas || !S.icms) { carregarDados(); return ph('db', 'Dados do sistema', 'Carregando…'); }
  const T = TX();
  return ph('db', 'Dados do sistema', 'Juros e Selic atualizam sozinhos pelo Banco Central. O ICMS muda por lei estadual (normalmente uma vez por ano): confira e ajuste aqui quando mudar.') +
    `<div class="card"><h3>Juros (Banco Central)</h3><p class="hint" style="margin-top:0">Fonte: ${esc(T.fonte)} · referência ${esc(T.ref)}${S.taxas.atualizado_em ? ' · conferido em ' + dataHora(S.taxas.atualizado_em) : ''}</p>${credL().filter((c) => c[2] != null).map((c) => `<div class="lst"><span class="sp">${c[1]}</span><b>${pct(c[2], 2)} a.m.</b></div>`).join('')}<div class="lst"><span class="sp">Selic (meta)</span><b>${pct(T.selic, 2)} a.a.</b></div><button class="btn sm" style="margin-top:10px" data-a="atualizar">${ic('clock')} Buscar agora</button></div>
  <div class="card" style="margin-top:14px"><h3>ICMS por estado (alíquota geral)</h3><p class="hint" style="margin-top:0">${esc(S.icms.fonte || '')}${S.icms.atualizado_em ? ' · ' + dataHora(S.icms.atualizado_em) : ''}</p>${UFS().map((u) => `<form data-f="icms" class="lst"><input type="hidden" name="uf" value="${u[0]}"><span class="sp">${u[1]} (${u[0]})</span><input name="valor" type="number" step="0.01" min="0" max="40" value="${u[2]}" style="width:96px;min-height:44px" aria-label="ICMS ${u[1]}"><button class="btn sm" aria-label="Salvar ${u[1]}">${ic('check')}</button></form>`).join('')}</div>`;
}
async function alunoSheet(email) {
  openSheet(() => shH(esc(nomeDe(email))) + '<p class="mute">Carregando…</p>');
  try {
    const r = await acao('alunoDetalhe', { email });
    openSheet(() => shH(esc(nomeDe(email))) + `<p class="mute" style="overflow-wrap:anywhere">${esc(email)}${r.ativo ? '' : ' · ainda não ativou a conta'}</p>${r.ativo ? `<h3>Lições concluídas</h3><p>${r.concl.map(esc).join(', ') || '<span class="mute">Nenhuma ainda.</span>'}</p><h3>Atividades</h3>${r.feitas.map((f) => `<div class="lst"><span class="sp">${esc(f.titulo)}<br><span class="mute" style="font-size:13px">${f.vezes} tentativa(s)</span></span><span class="chip ${f.best / f.tot >= 0.7 ? 'ok' : ''}">${f.best}/${f.tot}</span></div>`).join('') || '<p class="mute">Nenhuma ainda.</p>'}
    <h3 style="margin-top:14px">Histórico de pontos</h3>${r.pontos.map((p) => `<div class="hist"><span class="sp"><b style="color:var(--ink);font-size:15px">${esc(p.origem)}</b><br><span class="mute" style="font-size:14px">${esc(p.ref)} · ${p.data}</span></span><b>+${p.pts}</b></div>`).join('') || '<p class="mute">Sem pontos.</p>'}` : ''}`);
  } catch (e) { closeSheet(); toast(e.message); }
}

/* ---------- RENDER ---------- */
const VIEWS = { aluno: { painel: vPainelA, licoes: vLicoes, licao: vLicao, quizzes: vQuizzes, quiz: vQuiz, avatar: vAvatar, guia: vGuia, recompensas: vRecomp, perfil: vPerfil }, prof: { painel: vPainelP, turmas: vTurmas, assuntos: vAssuntos, atividades: vAtividades, medalhas: vMedalhas, desempenho: vDesemp, dados: vDados, perfil: vPerfil } };
function render() {
  if (D.user) { checkMed(); const V = VIEWS[D.user.papel]; app().innerHTML = shell((V[S.view] || V.painel)()); }
  else app().innerHTML = auth();
  drawCons(); tick();
}
function go(v, arg) {
  S.view = v; S.arg = arg; S.msg = null; S.amsg = null;
  if (v !== 'avatar') S.av = {};
  closeSheet(); render(); window.scrollTo(0, 0);
  if (D.user?.papel === 'aluno') ev('view', ativo(v));
}
function tick() { const el = document.getElementById('cdt'); if (!el) return; const s = Math.max(0, Math.round((S.exp - Date.now()) / 1000)); el.textContent = s ? `${String((s / 60) | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : 'expirado'; el.style.color = s ? '' : 'var(--bad)'; }

async function entrou() {
  await carregar(); prevE = null; S.view = 'painel'; S.msg = null; S.q = null;
  if (ls.get('fq_consent') && !D.user.consent) req('/api/auth/consent', {}).catch(() => {});
  render(); window.scrollTo(0, 0);
}

/* ---------- AÇÕES ---------- */
const A = {
  aceito() { ls.set('fq_consent', new Date().toISOString()); closeSheet(); drawCons(); if (D.user) req('/api/auth/consent', {}).catch(() => {}); toast('Preferência salva. Este aviso não aparece de novo.'); },
  pol() { openSheet(() => shH('Política de privacidade') + POL + `<button class="btn pri full" style="margin-top:16px" data-a="aceito">${ic('check')} Aceitar e continuar</button>`); },
  au(v) { S.auth = v; S.msg = null; render(); },
  ver(v) { const i = document.getElementById(v); i.type = i.type === 'password' ? 'text' : 'password'; },
  async reenviar() { try { const r = await req('/api/auth/esqueci', { email: S.email }); S.devCod = r.devCodigo || null; S.exp = Date.now() + 600e3; S.msg = ['okm', 'Novo código enviado. O anterior deixou de valer.']; } catch (e) { S.msg = ['err', e.message]; } render(); },
  go(v) { go(v); },
  mais() { openSheet(maisSheet); },
  close() { closeSheet(); },
  tema() { const h = document.documentElement; h.dataset.fq = h.dataset.fq === 'light' ? 'dark' : 'light'; ls.set('fq_tema', h.dataset.fq); if (sheetFn) closeSheet(); ev('tema'); render(); },
  async sair() { closeSheet(); await req('/api/auth/sair', {}).catch(() => {}); D = { user: null }; S.auth = 'login'; S.taxas = null; S.icms = null; render(); },
  lic(v) { go('licao', v); },
  concluir(v) { fazer('concluirLicao', { m: v }, 'Lição concluída! +20 pontos'); },
  async iniciar(v) {
    if (S.ocupado) return; S.ocupado = true;
    try { const r = await acao('quizIniciar', { atv: +v }); S.q = { tent: r.tent, titulo: r.titulo, pts: r.pts, qs: r.qs, i: 0, r: null, fb: null, fim: null }; go('quiz'); }
    catch (e) { toast(e.message); } finally { S.ocupado = false; }
  },
  async resp(v) {
    const q = S.q; if (!q || q.r != null || S.ocupado) return; S.ocupado = true;
    try { const r = await acao('quizResponder', { tent: q.tent, r: +v }); q.r = +v; q.fb = r; render(); }
    catch (e) { toast(e.message); } finally { S.ocupado = false; }
  },
  async prox() {
    const q = S.q; if (!q || S.ocupado) return;
    if (q.i + 1 < q.qs.length) { q.i++; q.r = null; q.fb = null; render(); return; }
    S.ocupado = true;
    try { q.fim = await acao('quizFinalizar', { tent: q.tent }); await carregar(); render(); window.scrollTo(0, 0); }
    catch (e) { toast(e.message); } finally { S.ocupado = false; }
  },
  avs(v) { const [k, i] = v.split(':'); S.av[k] = +i; render(); },
  async avsalvar() { const r = await fazer('avatar', { av: S.av }, 'Avatar salvo!'); if (r) S.av = {}; },
  gtab(v) { S.gtab = v; render(); },
  impm(v) { S.imp.modo = v; render(); },
  impp(v) { S.imp.a = { v: S.imp.a.v, icms: ufBy(S.imp.uf)[2], ...IMPP[v] }; render(); },
  usarIpi(v) { S.imp.a.ipi = +v; S.imp.modo = 'ali'; render(); toast('IPI aplicado no cálculo. Confira e toque em Calcular.'); },
  async ncm(v) { S.prod.carregando = true; render(); try { S.prod.det = await detalheProduto(v); S.prod.erro = null; } catch (e) { S.prod.erro = e.message; } S.prod.carregando = false; render(); },
  ncmVoltar() { S.prod.det = null; render(); },
  async atualizar() { S.taxas = null; S.icms = null; render(); await carregarDados(true); if (S.view === 'dados') render(); toast('Dados conferidos agora.'); },
  mf(v) { S.mf = v; render(); },
  medInfo(v) {
    const m = AUTO.find((x) => x.id === v); if (!m) return;
    const al = D.user.papel === 'aluno', on = al ? okM(ctx(), m) || autoE(ctx()).some((x) => x.id === v) : true, val = al ? progM(ctx(), m) : 0;
    openSheet(() => shH(esc(m.nome)) + `<div style="display:grid;place-items:center;padding:6px">${mSVG(m, on).replace('<svg ', '<svg style="width:130px;height:130px" ')}</div><p style="text-align:center"><span class="chip">${TIERS[m.tier][0]}</span> <span class="chip pri">${m.cat}</span></p><p style="text-align:center">${esc(m.desc)}.</p>${al ? (m.meta ? `<div class="bar"><i style="width:${Math.min(100, (val / m.meta) * 100)}%"></i></div><p class="hint" style="text-align:center">${Math.min(val, m.meta)} de ${m.meta}</p>` : '') + (on ? '<p class="okm" style="text-align:center">Conquistada!</p>' : '<p class="hint" style="text-align:center">Continue assim, você chega lá!</p>') : '<p class="hint" style="text-align:center">Entregue automaticamente pelo sistema.</p>'}`);
  },
  /* professor */
  novaTurma() { openSheet(() => turmaSheet()); },
  edTurma(v) { openSheet(() => turmaSheet(v)); },
  async rmTurma(v, el) { if (!confirma(el, 'turma' + v)) return; closeSheet(); await fazer('turmaExcluir', { id: +v }, 'Turma excluída.'); },
  abrir(v) { S.open = S.open === +v ? null : +v; S.amsg = null; render(); },
  async rmAluno(v, el) { if (!confirma(el, 'al' + v)) return; const [t, e] = v.split('|'); await fazer('alunoRemover', { turma: +t, email: e }, 'Aluno removido da turma.'); },
  novoAss() { if (!D.turmas.length) return toast('Crie uma turma primeiro.'); S.adraft = { id: null, titulo: '', desc: '', links: [], arquivos: [], novos: [], turmas: [] }; openSheet(assSheet); },
  edAss(v) { const a = D.assuntos.find((x) => x.id === +v); S.adraft = { ...JSON.parse(JSON.stringify(a)), novos: [] }; openSheet(assSheet); },
  async rmAss(v, el) { if (!confirma(el, 'ass' + v)) return; await fazer('assuntoExcluir', { id: +v }, 'Assunto excluído.'); },
  addLink() {
    const i = document.getElementById('ln'), u = i.value.trim();
    if (!/^https?:\/\/\S+\.\S+/.test(u)) { document.getElementById('lerr').innerHTML = '<p class="err">Cole um link completo, começando com https://</p>'; return; }
    S.adraft.links.push({ url: u, tipo: /youtu\.?be/.test(u) ? 'YouTube' : /drive\.google|docs\.google/.test(u) ? 'Google Drive' : 'Site' }); drawSheet();
  },
  rmLink(v) { S.adraft.links.splice(+v, 1); drawSheet(); },
  rmNovo(v) { S.adraft.novos.splice(+v, 1); drawSheet(); },
  async rmArq(v, el) { if (!confirma(el, 'arq' + v)) return; try { await acao('arquivoExcluir', { id: +v }); S.adraft.arquivos = S.adraft.arquivos.filter((f) => f.id !== +v); await carregar(); drawSheet(); toast('Arquivo excluído.'); } catch (e) { toast(e.message); } },
  async salvarAss() {
    const d = S.adraft, er = (m) => (document.getElementById('aerr').innerHTML = `<p class="err">${esc(m)}</p>`);
    if (!d.titulo.trim() || !d.turmas.length) return er('Informe o título e pelo menos uma turma.');
    if (S.ocupado) return; S.ocupado = true;
    try {
      const r = await acao('assuntoSalvar', { id: d.id, titulo: d.titulo, desc: d.desc, links: d.links, turmas: d.turmas });
      const falhas = [];
      for (const f of d.novos) { const fd = new FormData(); fd.append('assunto', r.id); fd.append('arquivo', f); try { await req('/api/arquivos', fd); } catch (e) { falhas.push(e.message); } }
      closeSheet(); await carregar(); render();
      toast(falhas.length ? falhas[0] : 'Assunto salvo.');
    } catch (e) { er(e.message); } finally { S.ocupado = false; }
  },
  serieSel(v) { const [k, s] = v.split(':'), d = k === 'dt' ? S.draft : S.adraft; D.turmas.filter((t) => t.serie == s).forEach((t) => { if (!d.turmas.includes(t.id)) d.turmas.push(t.id); }); drawSheet(); },
  novaAtv() { if (!D.turmas.length) return toast('Crie uma turma primeiro.'); S.draft = { id: null, titulo: '', desc: '', ref: 'm1', turmas: [], estado: 'rascunho', quando: '', pts: 10, qs: [{ p: '', o: ['', '', '', ''], c: 0, e: '' }] }; openSheet(atvSheet); },
  edAtv(v) { const a = D.atividades.find((x) => x.id === +v); S.draft = JSON.parse(JSON.stringify(a)); S.draft.quando = isoLocal(a.quando); S.draft.qs.forEach((q) => { while (q.o.length < 4) q.o.push(''); }); openSheet(atvSheet); },
  dupAtv(v) { fazer('atividadeDuplicar', { id: +v }, 'Atividade duplicada como rascunho.'); },
  est(v) { const [id, k] = v.split(':'); fazer('atividadeEstado', { id: +id, estado: k }, { publicada: 'Publicada! Os alunos das turmas já veem.', encerrada: 'Atividade encerrada.', arquivada: 'Atividade arquivada.', rascunho: 'Restaurada como rascunho.' }[k]); },
  addQ() { S.draft.qs.push({ p: '', o: ['', '', '', ''], c: 0, e: '' }); drawSheet(); },
  rmQ(v) { S.draft.qs.splice(+v, 1); drawSheet(); },
  async salvarAtv(v) {
    const d = S.draft; if (v) d.estado = v;
    if (S.ocupado) return; S.ocupado = true;
    try { const r = await acao('atividadeSalvar', { ...d, quando: d.quando ? new Date(d.quando).toISOString() : null }); closeSheet(); await carregar(); render(); toast(r.estado === 'rascunho' ? 'Salva como rascunho: alunos não veem.' : 'Atividade salva.'); }
    catch (e) { const x = document.getElementById('xerr'); if (x) x.innerHTML = `<p class="err">${esc(e.message)}</p>`; else toast(e.message); }
    finally { S.ocupado = false; }
  },
  fil(v) { S.fil = v; render(); },
  novaMed() { if (!D.atividades.length) return toast('Crie uma atividade primeiro.'); openSheet(() => medSheet()); },
  edMed(v) { openSheet(() => medSheet(v)); },
  async rmMed(v, el) { if (!confirma(el, 'med' + v)) return; await fazer('medalhaExcluir', { id: +v }, 'Medalha excluída.'); },
  dt(v) { S.dt = +v; render(); },
  aluno(v) { alunoSheet(v); }
};

/* ---------- FORMULÁRIOS ---------- */
const F = {
  async login(f) { S.email = f.get('email').trim(); try { await req('/api/auth/login', { email: S.email, senha: f.get('senha') }); await entrou(); } catch (e) { S.msg = ['err', e.message]; render(); } },
  async esqueci(f) { S.email = f.get('email').trim(); try { const r = await req('/api/auth/esqueci', { email: S.email }); S.devCod = r.devCodigo || null; S.exp = Date.now() + 600e3; S.auth = 'codigo'; S.msg = null; } catch (e) { S.msg = ['err', e.message]; } render(); },
  async codigo(f) { try { const r = await req('/api/auth/codigo', { email: S.email, codigo: f.get('code') }); S.resetTok = r.token; S.auth = 'nova'; S.msg = null; } catch (e) { S.msg = ['err', e.message]; } render(); },
  async nova(f) {
    if (f.get('n1') !== f.get('n2')) { S.msg = ['err', 'As senhas não conferem.']; return render(); }
    try { await req('/api/auth/nova', { token: S.resetTok, senha: f.get('n1') }); S.resetTok = null; S.devCod = null; S.auth = 'login'; S.msg = ['okm', 'Senha alterada! Entre com a nova senha.']; } catch (e) { S.msg = ['err', e.message]; }
    render();
  },
  async primeiro(f) {
    if (f.get('n1') !== f.get('n2')) { S.msg = ['err', 'As senhas não conferem.']; return render(); }
    try { await req('/api/auth/primeiro', { email: f.get('email'), senha: f.get('n1'), consent: !!ls.get('fq_consent') }); toast('Conta ativada!'); await entrou(); } catch (e) { S.msg = ['err', e.message]; render(); }
  },
  async cadastro(f) {
    if (f.get('n1') !== f.get('n2')) { S.msg = ['err', 'As senhas não conferem.']; return render(); }
    try { await req('/api/auth/cadastro', { nome: f.get('nome'), email: f.get('email'), senha: f.get('n1'), consent: !!ls.get('fq_consent') }); toast('Conta criada!'); await entrou(); } catch (e) { S.msg = ['err', e.message]; render(); }
  },
  async trocar(f, el) { const m = el.querySelector('#pm'); try { await req('/api/auth/trocar', { atual: f.get('a'), nova: f.get('n') }); m.innerHTML = '<p class="okm">Senha alterada!</p>'; el.reset(); } catch (e) { m.innerHTML = `<p class="err">${esc(e.message)}</p>`; } },
  async guia(f) {
    const g = { cen: f.get('cen') || '', obj: f.get('obj') || '', idade: f.get('idade'), renda: f.get('renda'), carregando: true };
    S.adv = g; render();
    try { const r = await req('/api/guia/conselhos', g); g.out = r.out; g.fonte = r.fonte; ev('cons'); } catch (e) { toast(e.message); }
    g.carregando = false; if (S.view === 'guia') render();
  },
  sim(f) { S.sim = { v: +f.get('v') || 0, n: +f.get('n') || 1, j: +f.get('j') || 0, r: +f.get('r') || 0 }; document.getElementById('simr').innerHTML = simOut(); ev('meta'); },
  impn(f) { const g = (k) => parseFloat(f.get(k)) || 0; S.imp.n = { v: g('v'), fed: g('fed'), est: g('est'), mun: g('mun') }; document.getElementById('impr').innerHTML = impOut(S.imp.n.v, S.imp.n.fed, S.imp.n.est, S.imp.n.mun); ev('imp'); },
  impa(f) { const g = (k) => parseFloat(f.get(k)) || 0, d = (S.imp.a = { v: g('v'), icms: g('icms'), pis: g('pis'), ipi: g('ipi'), iss: g('iss') }), t = impA(d); document.getElementById('impr').innerHTML = impOut(d.v, t.fed, t.est, t.mun); ev('imp'); },
  async prod(f) { const q = (f.get('q') || '').trim(); S.prod = { q, carregando: true }; render(); try { S.prod.res = await buscarProdutos(q); } catch (e) { S.prod.erro = e.message; } S.prod.carregando = false; render(); },
  emp(f) {
    const g = (k) => parseFloat(f.get(k)) || 0;
    S.emp = { mod: f.get('mod'), tx: g('tx'), v: g('v'), n: g('n'), renda: g('renda'), outras: g('outras'), fin: f.get('fin'), atual: g('atual') };
    document.getElementById('empr').innerHTML = empOut(); ev('emp'); if (S.lastLv === 2) ev('empr'); if (S.lastTroca) ev('troca');
  },
  async turma(f) { const id = f.get('id'); const r = await fazer('turmaSalvar', { id: id ? +id : null, nome: f.get('nome'), serie: +(f.get('serie') || 1) }, 'Turma salva.'); if (r) closeSheet(); },
  async alunos(f) {
    const t = +f.get('t'); const r = await fazer('alunosAdicionar', { turma: t, emails: f.get('emails') });
    if (r) { S.amsg = { t, html: (r.ok ? `<p class="okm">${r.ok} aluno(s) adicionado(s).</p>` : '') + (r.bad.length ? `<p class="err">Não adicionados: ${r.bad.map(esc).join(', ')}</p>` : '') }; render(); }
  },
  async medalha(f) { const id = f.get('id'); const r = await fazer('medalhaSalvar', { id: id ? +id : null, nome: f.get('nome'), desc: f.get('desc'), ic: f.get('ic') || 'star', atv: +f.get('atv') }, 'Medalha salva.'); if (r) closeSheet(); },
  async icms(f) { try { await acao('icmsSalvar', { uf: f.get('uf'), valor: f.get('valor') }); S.icms = await req('/api/dados/icms', undefined, 'GET'); toast('ICMS de ' + f.get('uf') + ' atualizado.'); render(); } catch (e) { toast(e.message); } }
};

/* ---------- EVENTOS ---------- */
let iniciado = false;
export async function iniciar() {
  if (iniciado) return; iniciado = true;
  document.addEventListener('click', (e) => {
    if (e.target.id === 'ov') { closeSheet(); return; }
    if (e.target.closest('.mat a')) ev('mat');
    const t = e.target.closest('[data-a]'); if (!t) return;
    e.preventDefault(); const fn = A[t.dataset.a]; if (fn) fn(t.dataset.v, t, e);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheetFn) closeSheet(); if (e.key === 'Enter' && e.target.matches('tr[data-a]')) e.target.click(); });
  document.addEventListener('submit', (e) => { e.preventDefault(); const fn = F[e.target.dataset.f]; if (fn) fn(new FormData(e.target), e.target); });
  let gloT;
  document.addEventListener('input', (e) => {
    const t = e.target, d = S.draft, ds = t.dataset;
    if (ds.d != null && d) { d[ds.d] = ds.d === 'pts' ? +t.value : t.value; }
    if (ds.qp != null) d.qs[+ds.qp].p = t.value;
    if (ds.qe != null) d.qs[+ds.qe].e = t.value;
    if (ds.qo != null) { const [i, j] = ds.qo.split('-'); d.qs[+i].o[+j] = t.value; }
    if (ds.ad != null) S.adraft[ds.ad] = t.value;
    if (t.id === 'gs') { S.gq = t.value; document.getElementById('gl').innerHTML = glossLista(); clearTimeout(gloT); if (t.value.trim().length > 1) gloT = setTimeout(() => ev('glo'), 1200); }
  });
  document.addEventListener('change', (e) => {
    const t = e.target, ds = t.dataset;
    if (ds.d === 'estado') { S.draft.estado = t.value; drawSheet(); }
    if (ds.qc != null) { const [i, j] = ds.qc.split('-'); S.draft.qs[+i].c = +j; }
    const tg = (arr, id, on) => { const k = arr.indexOf(id); if (on && k < 0) arr.push(id); if (!on && k >= 0) arr.splice(k, 1); };
    if (ds.dt != null) tg(S.draft.turmas, +ds.dt, t.checked);
    if (ds.adt != null) tg(S.adraft.turmas, +ds.adt, t.checked);
    if (ds.files) { [...t.files].forEach((f) => { if (f.size > 4 * 1024 * 1024) toast(`"${f.name}" passa de 4 MB. Use um link do Google Drive.`); else S.adraft.novos.push(f); }); drawSheet(); }
    if (t.id === 'uf-sel') { S.imp.uf = t.value; S.imp.a.icms = ufBy(t.value)[2]; ev('uf', t.value); render(); }
    if (t.id === 'em-mod') { const x = credTx(t.value), i = document.getElementById('e-tx'); if (x != null) i.value = x; else { i.value = ''; i.focus(); } }
    if (t.id === 'em-fin') document.getElementById('em-at').style.display = t.value === 'trocar' ? 'block' : 'none';
  });
  /* puxar para atualizar (public/ptr.js): busca os dados e continua na mesma tela */
  window.ptrApp = { atualizar: async () => { if (!D.user) return false; await carregar(); render(); } };
  setInterval(tick, 1000);
  try { await carregar(); } catch (e) { D = { user: null }; }
  if (D.user) S.dt = D.turmas?.[0]?.id ?? null;
  render();
}
