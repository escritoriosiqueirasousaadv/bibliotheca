export type Localizacao = 'casa' | 'escritorio'
export type EstadoLivro = 'otimo' | 'bom' | 'regular' | 'ruim'
export type StatusLeitura = 'para_ler' | 'lendo' | 'lido'
export type Prioridade = 'alta' | 'media' | 'baixa'
export type OrigemCompra = 'desejo' | 'bibliografia'

export interface Livro {
  id: string
  titulo: string
  autor: string
  editora?: string
  isbn?: string
  ano?: number
  genero?: string
  localizacao: Localizacao
  preco_pago?: number
  estado: EstadoLivro
  capa_url?: string
  sinopse?: string
  created_at: string
  updated_at: string
  leitura?: Leitura
}

export interface Leitura {
  id: string
  livro_id: string
  status: StatusLeitura
  data_inicio?: string
  data_fim?: string
  paginas_lidas: number
  avaliacao?: number
  resenha?: string
  anotacoes?: string
  created_at: string
  updated_at: string
}

export interface ItemCompra {
  id: string
  titulo: string
  autor?: string
  motivo?: string
  prioridade: Prioridade
  origem_livro_id?: string
  origem_tipo: OrigemCompra
  comprado: boolean
  comprado_em?: string
  preco_estimado?: number
  created_at: string
  livro_origem?: Livro
}

export interface LivroComLeitura extends Livro {
  leitura?: Leitura
}
