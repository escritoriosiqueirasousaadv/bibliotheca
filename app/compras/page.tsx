'use client'
export const dynamic = 'force-dynamic'
import { useEffect, useState } from 'react'
import Nav from '@/components/Nav'
import { supabase, ListaCompras, Livro } from '@/lib/supabase'

export default function Compras() {
  const [lista, setLista] = useState<ListaCompras[]>([])
  const [livrosLendo, setLivrosLendo] = useState<Livro[]>([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState<Partial<ListaCompras>>({ origem: 'desejo_proprio', prioridade: 'media', comprado: false })
  const [loading, setLoading] = useState(false)

  async function load() {
    const { data: c } = await supabase.from('lista_compras').select('*').order('created_at', { ascending: false })
    const { data: l } = await supabase.from('livros').select('id, titulo').in('status', ['lendo', 'para_ler'])
    if (c) setLista(c)
    if (l) setLivrosLendo(l as Livro[])
  }

  useEffect(() => { load() }, [])

  async function salvar() {
    setLoading(true)
    const dados = { ...form }
    if (dados.origem === 'desejo_proprio') { dados.livro_origem_id = undefined; dados.livro_origem_titulo = undefined }
    if (dados.livro_origem_id) {
      const lv = livrosLendo.find(l => l.id === dados.livro_origem_id)
      dados.livro_origem_titulo = lv?.titulo
    }
    await supabase.from('lista_compras').insert(dados)
    await load()
    setModal(false)
    setForm({ origem: 'desejo_proprio', prioridade: 'media', comprado: false })
    setLoading(false)
  }

  async function marcarComprado(id: string, v: boolean) {
    await supabase.from('lista_compras').update({ comprado: v }).eq('id', id)
    await load()
  }

  async function excluir(id: string) {
    if (!confirm('Remover da lista?')) return
    await supabase.from('lista_compras').delete().eq('id', id)
    await load()
  }

  const pendentes = lista.filter(l => !l.comprado)
  const comprados = lista.filter(l => l.comprado)

  const PRIO_COLOR: Record<string, string> = { alta: '#c87a4a', media: 'var(--gold)', baixa: 'var(--text3)' }
  const inp = (s?: object) => ({ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 6, color: 'var(--text)', padding: '10px 14px', fontSize: 14, fontFamily: 'EB Garamond, serif', width: '100%', ...s })

  return (
    <div style={{ display: 'flex' }}>
      <Nav />
      <main style={{ marginLeft: 220, flex: 1, padding: 48 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
          <div>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 11, letterSpacing: 4, marginBottom: 8 }}>§ IV — AQUISIÇÕES</div>
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 300 }}>Lista de Compras</h1>
            <div style={{ color: 'var(--text3)', marginTop: 4 }}>{pendentes.length} livros aguardando aquisição</div>
          </div>
          <button onClick={() => setModal(true)} style={{ background: 'var(--gold)', color: 'var(--bg)', border: 'none', borderRadius: 6, padding: '12px 24px', fontFamily: 'Cinzel, serif', fontSize: 12, letterSpacing: 2, cursor: 'pointer' }}>+ ADICIONAR</button>
        </div>

        {/* Pendentes */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--text3)', fontSize: 11, letterSpacing: 3, marginBottom: 16 }}>PARA COMPRAR</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {pendentes.map(item => (
              <div key={item.id} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                    <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18 }}>{item.titulo}</span>
                    <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 20, background: 'var(--bg3)', color: PRIO_COLOR[item.prioridade], border: `1px solid ${PRIO_COLOR[item.prioridade]}`, fontFamily: 'Cinzel, serif', letterSpacing: 1 }}>{item.prioridade.toUpperCase()}</span>
                  </div>
                  {item.autor && <div style={{ color: 'var(--text2)', fontSize: 14 }}>{item.autor}</div>}
                  {item.origem === 'indicado_por_livro' && item.livro_origem_titulo && (
                    <div style={{ color: 'var(--text3)', fontSize: 13, marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span>📖</span> Indicado em: <span style={{ color: 'var(--gold3)', fontStyle: 'italic' }}>{item.livro_origem_titulo}</span>
                    </div>
                  )}
                  {item.observacao && <div style={{ color: 'var(--text3)', fontSize: 13, marginTop: 4, fontStyle: 'italic' }}>{item.observacao}</div>}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => marcarComprado(item.id, true)} style={{ background: 'var(--green)', border: 'none', borderRadius: 6, padding: '8px 16px', color: 'white', cursor: 'pointer', fontSize: 13 }}>✓ Comprei</button>
                  <button onClick={() => excluir(item.id)} style={{ background: 'transparent', border: '1px solid var(--accent)', borderRadius: 6, padding: '8px 16px', color: 'var(--accent)', cursor: 'pointer', fontSize: 13 }}>✕</button>
                </div>
              </div>
            ))}
            {pendentes.length === 0 && <div style={{ color: 'var(--text3)', fontStyle: 'italic', padding: 24, fontFamily: 'Cormorant Garamond, serif', fontSize: 16 }}>Nenhum livro na lista.</div>}
          </div>
        </div>

        {/* Comprados */}
        {comprados.length > 0 && (
          <div>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--text3)', fontSize: 11, letterSpacing: 3, marginBottom: 16 }}>JÁ ADQUIRIDOS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, opacity: 0.6 }}>
              {comprados.map(item => (
                <div key={item.id} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ textDecoration: 'line-through', color: 'var(--text3)', fontFamily: 'Cormorant Garamond, serif', fontSize: 16 }}>{item.titulo}</span>
                    {item.autor && <span style={{ color: 'var(--text3)', fontSize: 13, marginLeft: 12 }}>{item.autor}</span>}
                  </div>
                  <button onClick={() => excluir(item.id)} style={{ background: 'transparent', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: 13 }}>✕</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Modal */}
      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, padding: 40, width: 540 }}>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 14, letterSpacing: 3, marginBottom: 24 }}>NOVO LIVRO — LISTA DE COMPRAS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[{ k: 'titulo', l: 'Título *' }, { k: 'autor', l: 'Autor' }].map(f => (
                <div key={f.k}>
                  <label style={{ display: 'block', color: 'var(--text3)', fontSize: 11, letterSpacing: 2, marginBottom: 6, fontFamily: 'Cinzel, serif' }}>{f.l.toUpperCase()}</label>
                  <input value={(form as any)[f.k] || ''} onChange={e => setForm(p => ({ ...p, [f.k]: e.target.value }))} style={inp()} />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', color: 'var(--text3)', fontSize: 11, letterSpacing: 2, marginBottom: 6, fontFamily: 'Cinzel, serif' }}>PRIORIDADE</label>
                <select value={form.prioridade} onChange={e => setForm(p => ({ ...p, prioridade: e.target.value as any }))} style={inp()}>
                  <option value="alta">Alta</option>
                  <option value="media">Média</option>
                  <option value="baixa">Baixa</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: 'var(--text3)', fontSize: 11, letterSpacing: 2, marginBottom: 6, fontFamily: 'Cinzel, serif' }}>ORIGEM</label>
                <select value={form.origem} onChange={e => setForm(p => ({ ...p, origem: e.target.value as any }))} style={inp()}>
                  <option value="desejo_proprio">Desejo próprio</option>
                  <option value="indicado_por_livro">Indicado em outro livro</option>
                </select>
              </div>
              {form.origem === 'indicado_por_livro' && (
                <div>
                  <label style={{ display: 'block', color: 'var(--text3)', fontSize: 11, letterSpacing: 2, marginBottom: 6, fontFamily: 'Cinzel, serif' }}>QUAL LIVRO INDICOU?</label>
                  <select value={form.livro_origem_id || ''} onChange={e => setForm(p => ({ ...p, livro_origem_id: e.target.value }))} style={inp()}>
                    <option value="">Selecione...</option>
                    {livrosLendo.map(l => <option key={l.id} value={l.id}>{l.titulo}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label style={{ display: 'block', color: 'var(--text3)', fontSize: 11, letterSpacing: 2, marginBottom: 6, fontFamily: 'Cinzel, serif' }}>OBSERVAÇÃO</label>
                <textarea value={form.observacao || ''} onChange={e => setForm(p => ({ ...p, observacao: e.target.value }))} rows={3} style={{ ...inp(), resize: 'vertical' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 24, justifyContent: 'flex-end' }}>
              <button onClick={() => setModal(false)} style={{ background: 'transparent', border: '1px solid var(--border2)', borderRadius: 6, padding: '12px 24px', color: 'var(--text2)', cursor: 'pointer' }}>Cancelar</button>
              <button onClick={salvar} disabled={loading} style={{ background: 'var(--gold)', color: 'var(--bg)', border: 'none', borderRadius: 6, padding: '12px 28px', fontFamily: 'Cinzel, serif', fontSize: 12, letterSpacing: 2, cursor: 'pointer' }}>
                {loading ? 'SALVANDO...' : 'ADICIONAR'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
