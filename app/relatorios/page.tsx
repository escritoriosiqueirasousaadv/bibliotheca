'use client'
export const dynamic = 'force-dynamic'
import { useEffect, useState } from 'react'
import Nav from '@/components/Nav'
import { supabase, Livro } from '@/lib/supabase'

export default function Relatorios() {
  const [livros, setLivros] = useState<Livro[]>([])

  useEffect(() => {
    supabase.from('livros').select('*').then(({ data }) => { if (data) setLivros(data) })
  }, [])

  const total = livros.length
  const lidos = livros.filter(l => l.status === 'lido').length
  const lendo = livros.filter(l => l.status === 'lendo').length
  const gasto = livros.reduce((s, l) => s + (l.preco || 0), 0)
  const comPreco = livros.filter(l => l.preco).length
  const mediaPreco = comPreco ? gasto / comPreco : 0

  const porGenero = livros.reduce((acc: Record<string, number>, l) => {
    const g = l.genero || 'Sem gênero'
    acc[g] = (acc[g] || 0) + 1
    return acc
  }, {})

  const porLocal = livros.reduce((acc: Record<string, number>, l) => {
    const g = l.localizacao || 'Sem local'
    acc[g] = (acc[g] || 0) + 1
    return acc
  }, {})

  const topAutores = Object.entries(
    livros.reduce((acc: Record<string, number>, l) => {
      const a = l.autor || 'Desconhecido'
      acc[a] = (acc[a] || 0) + 1
      return acc
    }, {})
  ).sort((a, b) => b[1] - a[1]).slice(0, 5)

  const melhores = livros.filter(l => l.avaliacao === 5).slice(0, 5)

  return (
    <div style={{ display: 'flex' }}>
      <Nav />
      <main style={{ marginLeft: 220, flex: 1, padding: 48 }}>
        <div style={{ marginBottom: 36 }}>
          <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 11, letterSpacing: 4, marginBottom: 8 }}>§ V — ESTATÍSTICAS</div>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 300 }}>Relatórios</h1>
        </div>

        {/* Resumo */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 40 }}>
          {[
            { l: 'Total', v: total, c: 'var(--gold)' },
            { l: 'Lidos', v: lidos, c: '#4a9a6a' },
            { l: 'Lendo', v: lendo, c: 'var(--blue)' },
            { l: 'Investido', v: `R$ ${gasto.toFixed(2)}`, c: '#8a6abd' },
          ].map(s => (
            <div key={s.l} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: '20px 20px' }}>
              <div style={{ color: 'var(--text3)', fontSize: 10, letterSpacing: 2, fontFamily: 'Cinzel, serif', marginBottom: 8 }}>{s.l.toUpperCase()}</div>
              <div style={{ fontSize: 28, fontFamily: 'Cormorant Garamond, serif', color: s.c }}>{s.v}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {/* Por gênero */}
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: 28 }}>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--text3)', fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>POR GÊNERO</div>
            {Object.entries(porGenero).sort((a, b) => b[1] - a[1]).map(([g, n]) => (
              <div key={g} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ color: 'var(--text)', fontSize: 14 }}>{g}</span>
                  <span style={{ color: 'var(--text3)', fontSize: 13 }}>{n}</span>
                </div>
                <div style={{ background: 'var(--bg3)', borderRadius: 4, height: 4 }}>
                  <div style={{ background: 'var(--gold)', height: 4, borderRadius: 4, width: `${(n / total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Por localização */}
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: 28 }}>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--text3)', fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>POR LOCALIZAÇÃO</div>
            {Object.entries(porLocal).sort((a, b) => b[1] - a[1]).map(([g, n]) => (
              <div key={g} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ color: 'var(--text)', fontSize: 14 }}>{g}</span>
                  <span style={{ color: 'var(--text3)', fontSize: 13 }}>{n}</span>
                </div>
                <div style={{ background: 'var(--bg3)', borderRadius: 4, height: 4 }}>
                  <div style={{ background: 'var(--blue)', height: 4, borderRadius: 4, width: `${(n / total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Top autores */}
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: 28 }}>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--text3)', fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>TOP AUTORES</div>
            {topAutores.map(([a, n], i) => (
              <div key={a} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold3)', fontSize: 12, width: 20 }}>{i + 1}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 16 }}>{a}</div>
                </div>
                <span style={{ color: 'var(--text3)', fontSize: 13 }}>{n} livro{n > 1 ? 's' : ''}</span>
              </div>
            ))}
          </div>

          {/* Financeiro */}
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: 28 }}>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--text3)', fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>FINANCEIRO</div>
            {[
              { l: 'Total investido', v: `R$ ${gasto.toFixed(2)}` },
              { l: 'Livros com preço registrado', v: `${comPreco} de ${total}` },
              { l: 'Preço médio por livro', v: `R$ ${mediaPreco.toFixed(2)}` },
              { l: 'Custo por livro lido', v: lidos ? `R$ ${(gasto / lidos).toFixed(2)}` : '—' },
            ].map(r => (
              <div key={r.l} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, borderBottom: '1px solid var(--border)', paddingBottom: 14 }}>
                <span style={{ color: 'var(--text2)', fontSize: 14 }}>{r.l}</span>
                <span style={{ color: 'var(--gold)', fontFamily: 'Cormorant Garamond, serif', fontSize: 16 }}>{r.v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Melhores avaliados */}
        {melhores.length > 0 && (
          <div style={{ marginTop: 24, background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: 28 }}>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--text3)', fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>CINCO ESTRELAS ★★★★★</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {melhores.map(l => (
                <div key={l.id} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 6, padding: '10px 16px' }}>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 15 }}>{l.titulo}</div>
                  <div style={{ color: 'var(--text3)', fontSize: 12 }}>{l.autor}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
