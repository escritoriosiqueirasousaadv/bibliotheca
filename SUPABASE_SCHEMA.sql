-- Execute este SQL no Supabase (SQL Editor)

create table livros (
  id uuid default gen_random_uuid() primary key,
  titulo text not null,
  autor text,
  editora text,
  isbn text,
  ano integer,
  paginas integer,
  genero text,
  localizacao text,
  preco numeric(10,2),
  status text not null default 'para_ler' check (status in ('para_ler', 'lendo', 'lido')),
  data_inicio date,
  data_fim date,
  avaliacao integer check (avaliacao between 1 and 5),
  resenha text,
  notas text,
  capa_url text,
  created_at timestamp with time zone default now()
);

create table lista_compras (
  id uuid default gen_random_uuid() primary key,
  titulo text not null,
  autor text,
  prioridade text not null default 'media' check (prioridade in ('alta', 'media', 'baixa')),
  origem text not null default 'desejo_proprio' check (origem in ('desejo_proprio', 'indicado_por_livro')),
  livro_origem_id uuid references livros(id) on delete set null,
  livro_origem_titulo text,
  observacao text,
  comprado boolean default false,
  created_at timestamp with time zone default now()
);

-- Habilitar acesso público (RLS desativado para uso pessoal)
alter table livros enable row level security;
alter table lista_compras enable row level security;

create policy "Acesso total" on livros for all using (true) with check (true);
create policy "Acesso total" on lista_compras for all using (true) with check (true);
