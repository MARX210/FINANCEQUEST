# FinanceQuest

**FinanceQuest: uma abordagem gamificada para educação financeira no ensino médio.**
TCC de Marx Vinicius Gama Vieira Bispo (Licenciatura em Informática, UTFPR).

App web, pensado primeiro para o celular, em que alunos do 1º, 2º e 3º ano estudam educação financeira com lições, quizzes, pontos e medalhas, e o professor cria turmas, conteúdos e atividades e acompanha o desempenho.

## O que tem

**Aluno**
- Painel, 6 lições prontas (alinhadas à BNCC) e materiais enviados pelo professor (links e arquivos)
- Quizzes com resposta na hora; a correção é feita no servidor e os pontos nunca contam duas vezes
- 108 medalhas automáticas (bronze, prata, ouro e diamante) + medalhas criadas pelo professor
- Ranking anônimo (só as 4 primeiras posições da turma, sem nomes) e histórico de pontos
- Avatar personalizável, modo claro e escuro
- Guia financeiro: conselhos (IA gratuita do Google ou regras próprias), impostos da compra separados em federal, estadual e municipal (27 estados), pesquisa de IPI por produto, simulador de empréstimo com CET e IOF, metas e glossário

**Professor**
- Turmas por série, cadastro de alunos pelo e-mail institucional (vários de uma vez)
- Assuntos próprios com links (YouTube, Google Drive, sites) e arquivos de até 4 MB
- Atividades: criar, editar, duplicar, agendar, publicar, encerrar, arquivar. O aluno nunca vê rascunho
- Medalhas ligadas a atividades (conquistadas com 70% de acertos)
- Desempenho individual de cada aluno
- Dados do sistema: juros do Banco Central e tabela de ICMS (editável quando a lei mudar)

**Conta e segurança**
- Login com senha (bcrypt) e sessão em cookie protegido
- Primeiro acesso do aluno (só se o e-mail estiver numa turma) e cadastro do professor
- "Esqueci minha senha" com código de 6 dígitos por e-mail: vale 10 minutos, uso único, até 5 tentativas
- Aviso de privacidade (LGPD): aceito uma vez, não aparece de novo

## Dados reais e gratuitos
| Dado | Fonte | Atualização |
|---|---|---|
| Juros médios (crédito pessoal, consignado, cheque especial, cartão) e Selic | API do Banco Central (SGS), sem cadastro | Todo dia, sozinho |
| IPI e imposto de importação por produto | tabelasfiscais.com.br (Receita Federal/TIPI), sem cadastro | Na hora da consulta |
| ICMS por estado | Legislação estadual, alíquota geral 2026 | O professor ajusta em "Dados do sistema" |
| Conselhos do Guia | Gemini (Google AI Studio, plano gratuito) | Opcional |

## Tecnologias
Next.js 16 · React 19 · PostgreSQL no Neon · JavaScript

## Como colocar no ar (Vercel)
1. Na Vercel, **Add New → Project** e importe este repositório.
2. Em **Environment Variables**, cadastre as variáveis do arquivo `.env.example`:
   - `DATABASE_URL`: no Neon, abra o projeto **financequest → Connect** e copie a string de conexão.
   - `AUTH_SECRET`: uma frase longa e aleatória.
   - `SMTP_*` e `EMAIL_FROM`: para enviar o código por e-mail. Com Gmail: ative a verificação em duas etapas e crie uma "senha de app".
   - `GEMINI_API_KEY` (opcional): crie de graça em aistudio.google.com.
   - `CRON_SECRET` (opcional).
3. Clique em **Deploy**.

## Rodar no computador
```bash
npm install
cp .env.example .env.local   # e preencha
npm run db:setup              # cria as tabelas (use "-- --demo" para dados de exemplo)
npm run dev                   # abre em http://localhost:3000
```
Sem SMTP configurado, em modo de desenvolvimento o código de recuperação aparece na tela.

## Contas de exemplo
Criadas com `npm run db:setup -- --demo` (senha `123456`):
- Professor: `prof.demo@escola.pr.gov.br`
- Aluno: `aluno.demo@escola.pr.gov.br`

Apague-as antes de usar com alunos de verdade.

## Estrutura
```
app/            páginas e rotas da API (auth, estado, acao, arquivos, dados, guia, cron)
lib/            regras do servidor, medalhas, conteúdo das lições, cliente (interface)
db/schema.sql   estrutura do banco
scripts/        criação do banco
```
