'use client'
export const dynamic = 'force-dynamic'
import { useEffect, useState } from 'react'
import Nav from '@/components/Nav'
import { supabase, Livro } from '@/lib/supabase'

export default function Leitura() {
  const [livros, setLivros] = useState<Livro[]>([])

  useEffect(() => {
    supabase.from('livros').select('*').order('created_at', { ascending: false }).then(({ data }) => { if (data) setLivros(data) })
  }, [])

  async function mudarStatus(id: string, status: Livro['status']) {
    const updates: Partial<Livro> = { status }
    if (status === 'lendo') updates.data_inicio = new Date().toISOString().split('T')[0]
    if (status === 'lido') updates.data_fim = new Date().toISOString().split('T')[0]
    await supabase.from('livros').update(updates).eq('id', id)
    setLivros(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l))
  }

  async function salvarNota(id: string, notas: string) {
    await supabase.from('livros').update({ notas }).eq('id', id)
  }

  const lendo = livros.filter(l => l.status === 'lendo')
  const para_ler = livros.filter(l => l.status === 'para_ler')
  const lidos = livros.filter(l => l.status === 'lido')

  const Card = ({ l }: { l: Livro }) => {
    const [nota, setNota] = useState(l.notas || '')
    const [salvando, setSalvando] = useState(false)
    return (
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, fontWeight: 500 }}>{l.titulo}</div>
            <div style={{ color: 'var(--text2)', fontSize: 14, marginTop: 2 }}>{l.autor}</div>
            {l.paginas && <div style={{ color: 'var(--text3)', fontSize: 12, marginTop: 2 }}>{l.paginas} páginas</div>}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
            {(['para_ler', 'lendo', 'lido'] as const).map(s => (
              <button key={s} onClick={() => mudarStatus(l.id, s)} style={{
                background: l.status === s ? 'var(--gold)' : 'var(--bg3)',
                color: l.status === s ? 'var(--bg)' : 'var(--text3)',
                border: '1px solid var(--border2)', borderRadius: 4,
                padding: '5px 12px', fontSize: 11, fontFamily: 'Cinzel, serif',
                letterSpacing: 1, cursor: 'pointer'
              }}>{s === 'para_ler' ? 'PARA LER' : s === 'lendo' ? 'LENDO' : 'LIDO'}</button>
            ))}
          </div>
        </div>
        {l.data_inicio && <div style={{ color: 'var(--text3)', fontSize: 12, marginBottom: 8 }}>Iniciado em: {l.data_inicio}</div>}
        {l.data_fim && <div style={{ color: 'var(--text3)', fontSize: 12, marginBottom: 8 }}>Concluído em: {l.data_fim}</div>}
        <textarea value={nota} onChange={e => setNota(e.target.value)} placeholder="Anotações de leitura..."
          rows={3} style={{ width: '100%', background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 6, color: 'var(--text)', padding: '10px 14px', fontSize: 13, fontFamily: 'EB Garamond, serif', resize: 'vertical', marginTop: 8 }} />
        <button onClick={async () => { setSalvando(true); await salvarNota(l.id, nota); setSalvando(false) }}
          style={{ marginTop: 8, background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 4, padding: '6px 16px', color: 'var(--text2)', cursor: 'pointer', fontSize: 12 }}>
          {salvando ? 'Salvando...' : 'Salvar nota'}
        </button>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex' }}>
      <Nav />
      <main style={{ marginLeft: 220, flex: 1, padding: 48 }}>
        <div style={{ marginBottom: 36 }}>
          <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 11, letterSpacing: 4, marginBottom: 8 }}>§ III — PROGRESSO</div>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 300 }}>Progresso de Leitura</h1>
        </div>

        {lendo.length > 0 && (
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontFamily: 'Cinzel, serif', color: '#4a9a6a', fontSize: 11, letterSpacing: 3, marginBottom: 16 }}>LENDO AGORA — {lendo.length}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {lendo.map(l => <Card key={l.id} l={l} />)}
            </div>
          </div>
        )}

        {para_ler.length > 0 && (
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--text3)', fontSize: 11, letterSpacing: 3, marginBottom: 16 }}>FILA DE LEITURA — {para_ler.length}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {para_ler.map(l => <Card key={l.id} l={l} />)}
            </div>
          </div>
        )}

        {lidos.length > 0 && (
          <div>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--blue)', fontSize: 11, letterSpacing: 3, marginBottom: 16 }}>CONCLUÍDOS — {lidos.length}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {lidos.map(l => <Card key={l.id} l={l} />)}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
