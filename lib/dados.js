// Dados externos: juros do Banco Central (atualiza sozinho) e ICMS por estado.
import { sql } from './db.js';
import { SERIES_BCB, TAXAS_PADRAO, UFS_PADRAO } from './conteudo.js';

async function ultimo(codigo) {
  const r = await fetch(`https://api.bcb.gov.br/dados/serie/bcdata.sgs.${codigo}/dados/ultimos/1?formato=json`, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error('BCB ' + codigo + ' ' + r.status);
  const [x] = await r.json();
  const v = parseFloat(String(x.valor).replace(',', '.'));
  if (!isFinite(v)) throw new Error('valor inválido');
  return { v, data: x.data };
}

// Busca as séries no Banco Central e grava. Se alguma falhar, mantém o último valor salvo.
export async function atualizarTaxas() {
  const atual = (await lerTaxas()).valor;
  const novo = { ...atual, am: { ...atual.am } };
  const erros = [];
  let ref = null;
  for (const [k, cod] of Object.entries(SERIES_BCB)) {
    try {
      const { v, data } = await ultimo(cod);
      if (k === 'selic') novo.selic = v;
      else { novo.am[k] = v; ref = data; }
    } catch (e) { erros.push(k); }
  }
  if (ref) {
    const [, m, a] = ref.split('/');
    novo.ref = `${['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'][+m - 1]}/${a}`;
  }
  novo.fonte = 'Banco Central do Brasil (SGS)';
  if (erros.length < Object.keys(SERIES_BCB).length) {
    await sql`insert into dados (chave, valor, fonte, atualizado_em) values ('taxas', ${JSON.stringify(novo)}, 'bcb', now())
      on conflict (chave) do update set valor = excluded.valor, fonte = excluded.fonte, atualizado_em = now()`;
  }
  return { taxas: novo, erros };
}

export async function lerTaxas() {
  const [r] = await sql`select valor, atualizado_em from dados where chave = 'taxas'`;
  return r ? { valor: r.valor, atualizado_em: r.atualizado_em } : { valor: TAXAS_PADRAO, atualizado_em: null };
}

// Lê as taxas; se estiverem com mais de 24 horas, atualiza na hora.
export async function taxasAtuais() {
  const t = await lerTaxas();
  if (!t.atualizado_em || Date.now() - new Date(t.atualizado_em).getTime() > 24 * 3600e3) {
    try { await atualizarTaxas(); return await lerTaxas(); } catch { /* usa o último salvo */ }
  }
  return t;
}

export async function lerIcms() {
  const [r] = await sql`select valor, atualizado_em, fonte from dados where chave = 'icms'`;
  return r ? { ufs: r.valor, atualizado_em: r.atualizado_em, fonte: r.fonte } : { ufs: UFS_PADRAO, atualizado_em: null, fonte: 'Legislação estadual (2026)' };
}

// IPI e Imposto de Importação por produto: tabelasfiscais.com.br (gratuito, sem cadastro).
const TF = 'https://tabelasfiscais.com.br/api/v1';
const BA = 'https://brasilapi.com.br/api/ncm/v1';
const so8 = (c) => String(c || '').replace(/\D/g, '').length === 8;
export async function buscarProduto(q) {
  try {
    const r = await fetch(`${TF}/ncm/buscar?q=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(12000), next: { revalidate: 86400 } });
    if (!r.ok) throw new Error('busca ' + r.status);
    const j = await r.json();
    const L = (j.resultados || []).filter((x) => so8(x.codigo_num || x.codigo)).slice(0, 15).map((x) => ({ codigo: x.codigo, descricao: x.descricao }));
    if (L.length) return L;
  } catch (e) { console.error('tabelasfiscais:', e.message); }
  // Reserva: BrasilAPI (gratuita, sem cadastro)
  const r = await fetch(`${BA}?search=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(12000), next: { revalidate: 86400 } });
  if (!r.ok) throw new Error('brasilapi ' + r.status);
  return (await r.json()).filter((x) => so8(x.codigo)).slice(0, 15).map((x) => ({ codigo: x.codigo, descricao: x.descricao }));
}
export async function detalheNcm(codigo) {
  try {
    const r = await fetch(`${TF}/ncm/${encodeURIComponent(codigo)}`, { signal: AbortSignal.timeout(12000), next: { revalidate: 86400 } });
    if (!r.ok) throw new Error('ncm ' + r.status);
    const j = await r.json();
    return {
      codigo: j.codigo, descricao: j.descricao,
      ipi: j.ipi ? { aliquota: j.ipi.aliquota, desde: j.ipi.vigente_desde, fonte: j.ipi.fonte } : null,
      ii: j.ii ? { aliquota: j.ii.aliquota, fonte: j.ii.fonte } : null
    };
  } catch (e) {
    console.error('tabelasfiscais:', e.message);
    const r = await fetch(`${BA}/${encodeURIComponent(String(codigo).replace(/\D/g, ''))}`, { signal: AbortSignal.timeout(12000) });
    const j = r.ok ? await r.json() : {};
    return { codigo, descricao: j.descricao || 'Produto', ipi: null, ii: null, semAliquota: true };
  }
}
