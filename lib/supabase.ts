import { createClient } from '@supabase/supabase-js'

export type Livro = {
  id: string
  titulo: string
  autor?: string
  editora?: string
  isbn?: string
  ano?: number
  paginas?: number
  genero?: string
  localizacao?: string
  preco?: number
  status: 'para_ler' | 'lendo' | 'lido'
  data_inicio?: string
  data_fim?: string
  avaliacao?: number
  resenha?: string
  notas?: string
  capa_url?: string
  created_at?: string
}

export type ListaCompras = {
  id: string
  titulo: string
  autor?: string
  prioridade: 'alta' | 'media' | 'baixa'
  origem: 'desejo_proprio' | 'indicado_por_livro'
  livro_origem_id?: string
  livro_origem_titulo?: string
  observacao?: string
  comprado: boolean
  created_at?: string
}

export type MensagemMel = {
  role: 'user' | 'assistant'
  content: string
}

let _supabase: ReturnType<typeof createClient> | null = null

export function getSupabase() {
  if (!_supabase) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !key) throw new Error('Supabase não configurado')
    _supabase = createClient(url, key)
  }
  return _supabase
}

// Proxy para compatibilidade
export const supabase = new Proxy({} as ReturnType<typeof createClient>, {
  get(_target, prop) {
    return (getSupabase() as any)[prop]
  }
})
