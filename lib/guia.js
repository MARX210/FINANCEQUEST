// Conselhos do Guia Financeiro: IA gratuita (Gemini) quando configurada, senão regras próprias.

const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export function conselhosRegras(g) {
  const out = [];
  const R = +g.renda || 0;
  const txt = ((g.cen || '') + ' ' + (g.obj || '')).toLowerCase();
  const mv = (g.obj || '').match(/r\$\s*([\d.]+(?:,\d+)?)/i);
  const mn = (g.obj || '').match(/(\d+)\s*mes/i);
  const V = mv ? parseFloat(mv[1].replace(/\./g, '').replace(',', '.')) : 0;
  const N = mn ? +mn[1] : 0;
  if (R > 0) out.push(['Organize sua renda', `Com ${brl(R)} por mês, um ponto de partida é: ${brl(R * 0.5)} para necessidades, ${brl(R * 0.3)} para desejos e ${brl(R * 0.2)} para guardar.`]);
  else out.push(['Comece mesmo sem renda fixa', 'Mesada, presentes ou bicos também contam. Anote tudo o que entra e separe uma parte, por menor que seja, assim que receber.']);
  if (V && N) {
    const pm = V / N;
    out.push(['Sua meta em passos', `${brl(V)} em ${N} meses significa guardar ${brl(pm)} por mês.` + (R > 0 ? (pm <= R * 0.2 ? ' Isso cabe nos 20% da sua renda: dá para chegar lá!' : ` Isso passa de 20% da sua renda. Que tal estender para ${Math.ceil(V / (R * 0.2 || 1))} meses ou cortar um desejo?`) : '')]);
  } else out.push(['Deixe a meta mais clara', 'Escreva valor e prazo, como "R$ 500 em 6 meses". Metas com número e data são mais fáceis de alcançar.']);
  if (/cart[aã]o|cr[eé]dito|parcel/.test(txt)) out.push(['Cuidado com o crédito', 'Se usar cartão ou parcelar, some todas as parcelas do mês antes de comprar algo novo, e nunca pague só o mínimo da fatura.']);
  if (/d[ií]vida|devendo|atrasad/.test(txt)) out.push(['Saia das dívidas primeiro', 'Liste as dívidas e comece pela de juros mais altos. Evite pegar crédito novo enquanto isso.']);
  if (/notebook|laptop|celular|t[eê]nis|comprar|videogame|console|moto/.test(txt)) out.push(['Compra planejada', 'Pesquise preços, espere uma promoção e, se puder, compre à vista: muitas lojas dão desconto.']);
  out.push(['Para refletir', 'Qual gasto do último mês você faria diferente? O que você sente quando atinge uma meta? Anote suas respostas e volte aqui no fim do mês.']);
  return out;
}

export async function conselhosIA(g) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const modelo = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const prompt = `Você é um orientador de educação financeira para estudantes do ensino médio no Brasil (BNCC).
Responda em português do Brasil, com linguagem simples, positiva e sem julgamentos.
Dê de 4 a 6 conselhos práticos e realistas para a situação abaixo. Use valores em reais quando ajudar.
Não recomende produtos financeiros específicos de bancos, apostas, criptomoedas ou nada ilegal. Se envolver dívida, incentive conversar com um adulto responsável.
Termine com um conselho de reflexão.
Responda SOMENTE com JSON no formato [{"titulo":"...","texto":"..."}].

Cenário: ${String(g.cen || '').slice(0, 1200)}
Objetivos: ${String(g.obj || '').slice(0, 400)}
Idade: ${+g.idade || ''}
Renda mensal aproximada: R$ ${+g.renda || 0}`;
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.6 } }),
    signal: AbortSignal.timeout(20000)
  });
  if (!r.ok) throw new Error('Gemini ' + r.status);
  const j = await r.json();
  const texto = j.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || '';
  const arr = JSON.parse(texto.replace(/^```json|```$/g, '').trim());
  const out = arr.filter((x) => x && x.titulo && x.texto).slice(0, 6).map((x) => [String(x.titulo).slice(0, 80), String(x.texto).slice(0, 600)]);
  if (!out.length) throw new Error('resposta vazia');
  return out;
}
