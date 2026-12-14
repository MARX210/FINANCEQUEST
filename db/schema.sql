-- FinanceQuest: estrutura do banco (PostgreSQL / Neon)
-- Pode rodar quantas vezes quiser: só cria o que ainda não existe.

create table if not exists users (
  id serial primary key,
  email text unique not null,
  senha_hash text not null,
  papel text not null check (papel in ('aluno','prof')),
  nome text not null,
  avatar jsonb,
  consent_at timestamptz,
  criado_em timestamptz default now()
);

create table if not exists turmas (
  id serial primary key,
  prof_id int not null references users(id) on delete cascade,
  nome text not null,
  serie int not null check (serie between 1 and 3),
  criado_em timestamptz default now()
);

-- e-mails institucionais cadastrados pelo professor (cada aluno em uma turma só)
create table if not exists turma_alunos (
  turma_id int not null references turmas(id) on delete cascade,
  email text not null unique,
  criado_em timestamptz default now(),
  primary key (turma_id, email)
);

create table if not exists assuntos (
  id serial primary key,
  prof_id int not null references users(id) on delete cascade,
  titulo text not null,
  descricao text default '',
  links jsonb default '[]',
  turmas int[] default '{}',
  criado_em timestamptz default now()
);

create table if not exists arquivos (
  id serial primary key,
  assunto_id int not null references assuntos(id) on delete cascade,
  nome text not null,
  tipo text,
  tamanho int,
  dados bytea not null,
  criado_em timestamptz default now()
);

create table if not exists atividades (
  id serial primary key,
  prof_id int not null references users(id) on delete cascade,
  titulo text not null,
  descricao text default '',
  ref text not null,
  turmas int[] default '{}',
  estado text not null check (estado in ('rascunho','publicada','agendada','encerrada','arquivada')),
  quando timestamptz,
  pts int not null default 10,
  qs jsonb not null default '[]',
  criado_em timestamptz default now()
);

create table if not exists medalhas (
  id serial primary key,
  prof_id int not null references users(id) on delete cascade,
  nome text not null,
  descricao text default '',
  icone text default 'star',
  atividade_id int references atividades(id) on delete set null,
  criado_em timestamptz default now()
);

-- histórico de pontos (a chave impede ganhar duas vezes pela mesma coisa)
create table if not exists pontos (
  id serial primary key,
  aluno_id int not null references users(id) on delete cascade,
  origem text not null,
  ref text not null,
  chave text not null,
  pts int not null,
  criado_em timestamptz default now(),
  unique (aluno_id, chave)
);

create table if not exists licoes_concluidas (
  aluno_id int not null references users(id) on delete cascade,
  modulo text not null,
  criado_em timestamptz default now(),
  primary key (aluno_id, modulo)
);

create table if not exists feitas (
  aluno_id int not null references users(id) on delete cascade,
  atividade_id int not null references atividades(id) on delete cascade,
  ac int not null,
  best int not null,
  tot int not null,
  vezes int not null default 1,
  atualizado_em timestamptz default now(),
  primary key (aluno_id, atividade_id)
);

create table if not exists tentativas (
  id serial primary key,
  aluno_id int not null references users(id) on delete cascade,
  atividade_id int not null references atividades(id) on delete cascade,
  respostas jsonb not null default '[]',
  finalizada boolean not null default false,
  criado_em timestamptz default now()
);

create table if not exists stats (
  aluno_id int primary key references users(id) on delete cascade,
  dados jsonb not null default '{}'
);

create table if not exists reset_codes (
  id serial primary key,
  email text not null,
  code_hash text not null,
  expira timestamptz not null,
  tentativas int not null default 0,
  usado boolean not null default false,
  criado_em timestamptz default now()
);
create index if not exists reset_codes_email on reset_codes(email);

-- dados externos guardados (juros do Banco Central, ICMS etc.)
create table if not exists dados (
  chave text primary key,
  valor jsonb not null,
  fonte text,
  atualizado_em timestamptz default now()
);
