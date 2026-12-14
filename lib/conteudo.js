// Conteúdo fixo do FinanceQuest: módulos, glossário e tabelas de referência.

export const MODS = [
  { id: 'm1', t: 'Noções Básicas de Orçamento', d: 'Aprenda a criar e gerenciar seu orçamento pessoal de forma eficaz.', tema: 'Orçamento Pessoal', bncc: 'EM13MAT101', ic: 'coin', c: '#3b8fd0', s: [
    ['O que é orçamento', 'Orçamento é o plano que mostra quanto dinheiro entra e quanto sai em um período, normalmente um mês. Com ele você decide para onde o dinheiro vai, em vez de descobrir no fim do mês que ele acabou.'],
    ['A regra 50-30-20', 'Um ponto de partida simples: 50% para necessidades (transporte, alimentação, contas), 30% para desejos (lazer, roupas, streaming) e 20% para poupança e metas. Ajuste à sua realidade.'],
    ['Na prática', 'Lucas recebe R$ 600 de um estágio. Ele separa R$ 300 para transporte e lanche, R$ 180 para lazer e guarda R$ 120. Se um mês apertar, ele corta primeiro nos desejos.']] },
  { id: 'm2', t: 'Entendendo o Crédito', d: 'Descubra como o crédito funciona, sua importância e uso responsável.', tema: 'Crédito e Juros', bncc: 'EM13MAT102', ic: 'card', c: '#d9783f', s: [
    ['Crédito é dinheiro emprestado', 'Quando você usa crédito, está usando um dinheiro que não é seu e que volta com juros. Cartão, empréstimo e financiamento são formas de crédito.'],
    ['O perigo do mínimo', 'Pagar só o mínimo da fatura joga o restante no crédito rotativo, um dos juros mais altos do mercado. A dívida cresce rápido.'],
    ['Compare pelo CET', 'O Custo Efetivo Total reúne juros, tarifas e impostos. Para comparar duas ofertas, olhe o CET, não só o valor da parcela.']] },
  { id: 'm3', t: 'Introdução aos Investimentos', d: 'Comece com os fundamentos do investimento para o futuro.', tema: 'Poupança e Investimento', bncc: 'EM13MAT305', ic: 'trend', c: '#2aa876', s: [
    ['Fazer o dinheiro trabalhar', 'Investir é aplicar o dinheiro para que ele renda ao longo do tempo, em vez de ficar parado.'],
    ['Juros compostos', 'É rendimento sobre rendimento. R$ 100 a 1% ao mês viram cerca de R$ 112,68 em 12 meses. Quanto mais cedo começar, maior o efeito.'],
    ['Risco, prazo e liquidez', 'Poupança, Tesouro Selic e CDB são opções comuns para começar. Cada uma tem risco, prazo e liquidez (facilidade de resgatar) diferentes.']] },
  { id: 'm4', t: 'Estratégias de Poupança', d: 'Explore diferentes maneiras de economizar dinheiro e alcançar seus objetivos financeiros.', tema: 'Poupança e Investimento', bncc: 'EM13MAT101', ic: 'piggy', c: '#c98a12', s: [
    ['Pague-se primeiro', 'Separe a parte da poupança assim que receber, antes de gastar com o resto.'],
    ['Corte os vazamentos', 'Pequenos gastos diários parecem nada, mas R$ 8 por dia viram R$ 240 no mês.'],
    ['Reserva de emergência', 'Guarde o equivalente a alguns meses de gastos para imprevistos. Ela evita que você precise de crédito caro.']] },
  { id: 'm5', t: 'Metas Financeiras', d: 'Defina metas financeiras inteligentes e crie um plano para alcançá-las.', tema: 'Orçamento Pessoal', bncc: 'EM13MAT101', ic: 'flag', c: '#2f9fb3', s: [
    ['Meta SMART', 'Uma boa meta é específica, mensurável, alcançável, relevante e tem prazo. "Juntar R$ 900 até junho" é melhor que "guardar dinheiro".'],
    ['Divida em partes', 'R$ 900 em 6 meses dá R$ 150 por mês. Uma meta grande fica possível quando vira passos pequenos.'],
    ['Acompanhe', 'Registrar o progresso todo mês ajuda a manter o foco e a ajustar o plano a tempo.']] },
  { id: 'm6', t: 'Evitando Dívidas', d: 'Entenda os riscos da dívida e como gerenciá-la com sabedoria.', tema: 'Consumo Consciente', bncc: 'EM13CHS504', ic: 'cart', c: '#c5544f', s: [
    ['Preciso ou quero?', 'Antes de comprar, pare um minuto: isso é necessidade ou desejo? Dá para esperar e comprar à vista?'],
    ['Parcelas somam', 'Cada parcelamento compromete a renda dos próximos meses. Várias parcelas pequenas juntas podem estourar o orçamento.'],
    ['Consumo consciente', 'Comprar menos e melhor também reduz o impacto ambiental e social do que consumimos.']] }
];
export const modBy = (id) => MODS.find((m) => m.id === id);

export const GLOSS = [['Orçamento', 'Plano que organiza quanto dinheiro entra e sai em um período.'], ['Juros simples', 'Juros calculados sempre sobre o valor inicial.'], ['Juros compostos', 'Juros calculados sobre o valor inicial mais os juros já acumulados.'], ['CET', 'Custo Efetivo Total: soma juros, tarifas e impostos de um crédito.'], ['Crédito rotativo', 'Crédito automático quando se paga menos que o total da fatura; tem juros muito altos.'], ['Liquidez', 'Rapidez para transformar um investimento em dinheiro sem perder valor.'], ['Reserva de emergência', 'Dinheiro guardado para imprevistos, como conserto ou perda de renda.'], ['Inflação', 'Aumento geral dos preços, que reduz o poder de compra do dinheiro.'], ['Selic', 'Taxa básica de juros da economia brasileira, definida pelo Banco Central.'], ['Tesouro Direto', 'Programa para comprar títulos públicos pela internet.'], ['CDB', 'Título emitido por bancos: você empresta ao banco e recebe juros.'], ['Inadimplência', 'Quando uma dívida não é paga no prazo.'], ['Consumo consciente', 'Comprar pensando na real necessidade e no impacto social e ambiental.'], ['Meta SMART', 'Meta específica, mensurável, alcançável, relevante e com prazo.'], ['ICMS', 'Imposto estadual sobre a circulação de mercadorias e alguns serviços.'], ['ISS', 'Imposto municipal sobre serviços.'], ['IPI', 'Imposto federal sobre produtos industrializados.'], ['IOF', 'Imposto federal sobre operações financeiras, como empréstimos.'], ['CBS e IBS', 'Novos tributos da reforma tributária que vão substituir PIS, Cofins, ICMS e ISS até 2033.']];

// Alíquota geral (modal) de ICMS por estado em 2026. Valor inicial: o sistema guarda e o professor pode atualizar.
export const UFS_PADRAO = [['AC', 'Acre', 19], ['AL', 'Alagoas', 20.5], ['AP', 'Amapá', 18], ['AM', 'Amazonas', 20], ['BA', 'Bahia', 20.5], ['CE', 'Ceará', 20], ['DF', 'Distrito Federal', 20], ['ES', 'Espírito Santo', 17], ['GO', 'Goiás', 19], ['MA', 'Maranhão', 23], ['MT', 'Mato Grosso', 17], ['MS', 'Mato Grosso do Sul', 17], ['MG', 'Minas Gerais', 18], ['PA', 'Pará', 19], ['PB', 'Paraíba', 20], ['PR', 'Paraná', 19.5], ['PE', 'Pernambuco', 20.5], ['PI', 'Piauí', 22.5], ['RJ', 'Rio de Janeiro', 22, 'inclui 2% do fundo de combate à pobreza'], ['RN', 'Rio Grande do Norte', 20], ['RS', 'Rio Grande do Sul', 17], ['RO', 'Rondônia', 19.5], ['RR', 'Roraima', 20], ['SC', 'Santa Catarina', 17], ['SP', 'São Paulo', 18], ['SE', 'Sergipe', 19, 'mais 1% do fundo de combate à pobreza em alguns casos'], ['TO', 'Tocantins', 20]];

// Séries do Banco Central (SGS), todas em % ao mês, e a Selic meta (série 432, % ao ano).
export const SERIES_BCB = { pessoal: 25464, cheque: 25463, parc: 25478, rot: 25477, inss: 25468, privado: 25466, selic: 432 };

// Valores iniciais (out/2026) usados só até a primeira atualização automática.
export const TAXAS_PADRAO = {
  selic: 13.75,
  am: { pessoal: 6.54, cheque: 7.42, parc: 9.42, rot: 15.2, inss: 1.75, privado: 3.5 },
  tetoInss: 1.85,
  ref: 'out/2026',
  fonte: 'Valores iniciais (Banco Central, out/2026)'
};

export const IBPT_REF = [['Arroz 5 kg', 10.4], ['Cerveja em lata', 46.3], ['Smartphone importado', 48.2], ['Videogame', 48.8], ['Perfume nacional', 53.5]];
