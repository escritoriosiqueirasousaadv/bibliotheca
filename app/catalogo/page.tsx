'use client'
export const dynamic = 'force-dynamic'
import { useEffect, useState } from 'react'
import Nav from '@/components/Nav'
import { supabase, Livro } from '@/lib/supabase'

const STATUS_LABELS: Record<string, string> = { para_ler: 'Para Ler', lendo: 'Lendo', lido: 'Lido' }
const STATUS_COLORS: Record<string, string> = { para_ler: 'var(--text3)', lendo: '#4a9a6a', lido: 'var(--blue)' }

export default function Catalogo() {
  const [livros, setLivros] = useState<Livro[]>([])
  const [filtro, setFiltro] = useState('')
  const [statusFiltro, setStatusFiltro] = useState('')
  const [modal, setModal] = useState(false)
  const [editando, setEditando] = useState<Livro | null>(null)
  const [form, setForm] = useState<Partial<Livro>>({ status: 'para_ler' })
  const [loading, setLoading] = useState(false)

  async function load() {
    const { data } = await supabase.from('livros').select('*').order('created_at', { ascending: false })
    if (data) setLivros(data)
  }

  useEffect(() => { load() }, [])

  const filtrados = livros.filter(l => {
    const q = filtro.toLowerCase()
    const match = !q || l.titulo.toLowerCase().includes(q) || (l.autor || '').toLowerCase().includes(q)
    const st = !statusFiltro || l.status === statusFiltro
    return match && st
  })

  async function salvar() {
    setLoading(true)
    if (editando) {
      await supabase.from('livros').update(form as any).eq('id', editando.id)
    } else {
      await supabase.from('livros').insert(form as any)
    }
    await load()
    setModal(false)
    setEditando(null)
    setForm({ status: 'para_ler' })
    setLoading(false)
  }

  async function excluir(id: string) {
    if (!confirm('Excluir este livro?')) return
    await supabase.from('livros').delete().eq('id', id)
    await load()
  }

  function abrir(l?: Livro) {
    setEditando(l || null)
    setForm(l ? { ...l } : { status: 'para_ler' })
    setModal(true)
  }

  const inp = (style?: object) => ({
    background: 'var(--bg3)', border: '1px solid var(--border2)',
    borderRadius: 6, color: 'var(--text)', padding: '10px 14px',
    fontSize: 14, fontFamily: 'EB Garamond, serif', width: '100%', ...style
  })

  return (
    <div style={{ display: 'flex' }}>
      <Nav />
      <main style={{ marginLeft: 220, flex: 1, padding: 48 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
          <div>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 11, letterSpacing: 4, marginBottom: 8 }}>§ II — ACERVO</div>
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 300 }}>Catálogo de Livros</h1>
          </div>
          <button onClick={() => abrir()} style={{
            background: 'var(--gold)', color: 'var(--bg)', border: 'none', borderRadius: 6,
            padding: '12px 24px', fontFamily: 'Cinzel, serif', fontSize: 12, letterSpacing: 2, cursor: 'pointer'
          }}>+ ADICIONAR</button>
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
          <input placeholder="Buscar por título ou autor..." value={filtro} onChange={e => setFiltro(e.target.value)}
            style={{ ...inp(), maxWidth: 320 }} />
          <select value={statusFiltro} onChange={e => setStatusFiltro(e.target.value)} style={{ ...inp(), width: 160 }}>
            <option value="">Todos os status</option>
            <option value="para_ler">Para Ler</option>
            <option value="lendo">Lendo</option>
            <option value="lido">Lido</option>
          </select>
        </div>

        {/* Lista */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtrados.map(l => (
            <div key={l.id} style={{
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '20px 24px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, fontWeight: 500 }}>{l.titulo}</span>
                  <span style={{
                    fontSize: 11, padding: '2px 10px', borderRadius: 20,
                    background: 'var(--bg3)', color: STATUS_COLORS[l.status], border: `1px solid ${STATUS_COLORS[l.status]}`,
                    fontFamily: 'Cinzel, serif', letterSpacing: 1
                  }}>{STATUS_LABELS[l.status]}</span>
                </div>
                <div style={{ color: 'var(--text2)', fontSize: 14 }}>
                  {l.autor}{l.editora ? ` · ${l.editora}` : ''}{l.ano ? ` · ${l.ano}` : ''}
                </div>
                <div style={{ color: 'var(--text3)', fontSize: 13, marginTop: 4, display: 'flex', gap: 16 }}>
                  {l.genero && <span>{l.genero}</span>}
                  {l.localizacao && <span>📍 {l.localizacao}</span>}
                  {l.preco && <span>R$ {l.preco.toFixed(2)}</span>}
                  {l.avaliacao && <span>{'★'.repeat(l.avaliacao)}{'☆'.repeat(5 - l.avaliacao)}</span>}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => abrir(l)} style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 6, padding: '8px 16px', color: 'var(--text2)', cursor: 'pointer', fontSize: 13 }}>Editar</button>
                <button onClick={() => excluir(l.id)} style={{ background: 'transparent', border: '1px solid var(--accent)', borderRadius: 6, padding: '8px 16px', color: 'var(--accent)', cursor: 'pointer', fontSize: 13 }}>✕</button>
              </div>
            </div>
          ))}
          {filtrados.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text3)', padding: 60, fontStyle: 'italic', fontSize: 18, fontFamily: 'Cormorant Garamond, serif' }}>
              Nenhum livro encontrado.
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, padding: 40, width: 600, maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 14, letterSpacing: 3, marginBottom: 24 }}>
              {editando ? 'EDITAR LIVRO' : 'NOVO LIVRO'}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { k: 'titulo', l: 'Título *', full: true },
                { k: 'autor', l: 'Autor' },
                { k: 'editora', l: 'Editora' },
                { k: 'isbn', l: 'ISBN' },
                { k: 'ano', l: 'Ano', type: 'number' },
                { k: 'paginas', l: 'Páginas', type: 'number' },
                { k: 'genero', l: 'Gênero' },
                { k: 'localizacao', l: 'Localização (ex: Escritório)' },
                { k: 'preco', l: 'Preço pago (R$)', type: 'number' },
              ].map(f => (
                <div key={f.k} style={{ gridColumn: f.full ? '1 / -1' : 'auto' }}>
                  <label style={{ display: 'block', color: 'var(--text3)', fontSize: 11, letterSpacing: 2, marginBottom: 6, fontFamily: 'Cinzel, serif' }}>{f.l.toUpperCase()}</label>
                  <input type={f.type || 'text'} value={(form as any)[f.k] || ''} onChange={e => setForm(p => ({ ...p, [f.k]: f.type === 'number' ? parseFloat(e.target.value) || undefined : e.target.value }))}
                    style={inp()} />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', color: 'var(--text3)', fontSize: 11, letterSpacing: 2, marginBottom: 6, fontFamily: 'Cinzel, serif' }}>STATUS</label>
                <select value={form.status || 'para_ler'} onChange={e => setForm(p => ({ ...p, status: e.target.value as any }))} style={inp()}>
                  <option value="para_ler">Para Ler</option>
                  <option value="lendo">Lendo</option>
                  <option value="lido">Lido</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: 'var(--text3)', fontSize: 11, letterSpacing: 2, marginBottom: 6, fontFamily: 'Cinzel, serif' }}>AVALIAÇÃO (1-5)</label>
                <input type="number" min={1} max={5} value={form.avaliacao || ''} onChange={e => setForm(p => ({ ...p, avaliacao: parseInt(e.target.value) || undefined }))} style={inp()} />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', color: 'var(--text3)', fontSize: 11, letterSpacing: 2, marginBottom: 6, fontFamily: 'Cinzel, serif' }}>RESENHA / ANOTAÇÕES</label>
                <textarea value={form.notas || ''} onChange={e => setForm(p => ({ ...p, notas: e.target.value }))} rows={4} style={{ ...inp(), resize: 'vertical' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 24, justifyContent: 'flex-end' }}>
              <button onClick={() => { setModal(false); setEditando(null) }} style={{ background: 'transparent', border: '1px solid var(--border2)', borderRadius: 6, padding: '12px 24px', color: 'var(--text2)', cursor: 'pointer' }}>Cancelar</button>
              <button onClick={salvar} disabled={loading} style={{ background: 'var(--gold)', color: 'var(--bg)', border: 'none', borderRadius: 6, padding: '12px 28px', fontFamily: 'Cinzel, serif', fontSize: 12, letterSpacing: 2, cursor: 'pointer' }}>
                {loading ? 'SALVANDO...' : 'SALVAR'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
