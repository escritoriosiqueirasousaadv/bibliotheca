-- BIBLIOTHECA - Schema Supabase
-- Execute este SQL no Supabase SQL Editor

-- Tabela de livros do catálogo
CREATE TABLE livros (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo TEXT NOT NULL,
  autor TEXT NOT NULL,
  editora TEXT,
  isbn TEXT,
  ano INTEGER,
  genero TEXT,
  localizacao TEXT DEFAULT 'casa', -- 'casa' ou 'escritorio'
  preco_pago DECIMAL(10,2),
  estado TEXT DEFAULT 'bom', -- 'otimo', 'bom', 'regular', 'ruim'
  capa_url TEXT,
  sinopse TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de progresso de leitura
CREATE TABLE leituras (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  livro_id UUID REFERENCES livros(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'para_ler', -- 'para_ler', 'lendo', 'lido'
  data_inicio DATE,
  data_fim DATE,
  paginas_lidas INTEGER DEFAULT 0,
  avaliacao INTEGER CHECK (avaliacao >= 1 AND avaliacao <= 5),
  resenha TEXT,
  anotacoes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de lista de compras
CREATE TABLE lista_compras (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo TEXT NOT NULL,
  autor TEXT,
  motivo TEXT, -- por que quer comprar
  prioridade TEXT DEFAULT 'media', -- 'alta', 'media', 'baixa'
  origem_livro_id UUID REFERENCES livros(id) ON DELETE SET NULL, -- livro que citou este
  origem_tipo TEXT DEFAULT 'desejo', -- 'desejo' ou 'bibliografia'
  comprado BOOLEAN DEFAULT FALSE,
  comprado_em DATE,
  preco_estimado DECIMAL(10,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS (Row Level Security) - sem autenticação por enquanto, acesso livre
ALTER TABLE livros ENABLE ROW LEVEL SECURITY;
ALTER TABLE leituras ENABLE ROW LEVEL SECURITY;
ALTER TABLE lista_compras ENABLE ROW LEVEL SECURITY;

-- Políticas de acesso livre (sem login)
CREATE POLICY "acesso_livre_livros" ON livros FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "acesso_livre_leituras" ON leituras FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "acesso_livre_compras" ON lista_compras FOR ALL USING (true) WITH CHECK (true);

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER livros_updated_at BEFORE UPDATE ON livros FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER leituras_updated_at BEFORE UPDATE ON leituras FOR EACH ROW EXECUTE FUNCTION update_updated_at();
