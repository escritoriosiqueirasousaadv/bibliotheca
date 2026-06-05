'use client'
export const dynamic = 'force-dynamic'
import { useEffect, useState } from 'react'
import Nav from '@/components/Nav'
import { supabase } from '@/lib/supabase'

export default function Painel() {
  const [stats, setStats] = useState({ total: 0, lendo: 0, lidos: 0, para_ler: 0, compras: 0, gasto: 0 })

  useEffect(() => {
    async function load() {
      const { data: livros } = await supabase.from('livros').select('status, preco')
      const { data: compras } = await supabase.from('lista_compras').select('comprado')
      if (livros) {
        setStats({
          total: livros.length,
          lendo: livros.filter(l => l.status === 'lendo').length,
          lidos: livros.filter(l => l.status === 'lido').length,
          para_ler: livros.filter(l => l.status === 'para_ler').length,
          compras: compras?.filter(c => !c.comprado).length || 0,
          gasto: livros.reduce((s, l) => s + (l.preco || 0), 0),
        })
      }
    }
    load()
  }, [])

  const cards = [
    { label: 'Total no Acervo', value: stats.total, color: 'var(--gold)', icon: '📚' },
    { label: 'Lendo Agora', value: stats.lendo, color: '#4a9a6a', icon: '📖' },
    { label: 'Livros Lidos', value: stats.lidos, color: 'var(--blue)', icon: '✓' },
    { label: 'Para Ler', value: stats.para_ler, color: 'var(--text2)', icon: '◷' },
    { label: 'Lista de Compras', value: stats.compras, color: '#c87a4a', icon: '🛒' },
    { label: 'Total Investido', value: `R$ ${stats.gasto.toFixed(2)}`, color: '#8a6abd', icon: '💰' },
  ]

  return (
    <div style={{ display: 'flex' }}>
      <Nav />
      <main style={{ marginLeft: 220, flex: 1, padding: 48, minHeight: '100vh' }}>
        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 11, letterSpacing: 4, marginBottom: 12 }}>
            § I — PAINEL GERAL
          </div>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 42, fontWeight: 300, color: 'var(--text)', lineHeight: 1.1 }}>
            Bem-vindo à sua<br />
            <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Bibliotheca</span>
          </h1>
          <div style={{ color: 'var(--text3)', marginTop: 12, fontSize: 15, fontStyle: 'italic' }}>
            Lex · Sapientia · Libertas
          </div>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 48 }}>
          {cards.map(c => (
            <div key={c.label} style={{
              background: 'var(--bg2)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: '28px 24px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: 16, right: 20, fontSize: 28, opacity: 0.15 }}>{c.icon}</div>
              <div style={{ color: 'var(--text3)', fontSize: 11, letterSpacing: 2, marginBottom: 12, fontFamily: 'Cinzel, serif' }}>
                {c.label.toUpperCase()}
              </div>
              <div style={{ fontSize: 36, fontFamily: 'Cormorant Garamond, serif', color: c.color, fontWeight: 500 }}>
                {c.value}
              </div>
            </div>
          ))}
        </div>

        {/* Frase */}
        <div style={{
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          borderLeft: '3px solid var(--gold)',
          borderRadius: 8,
          padding: '24px 32px',
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 18,
          fontStyle: 'italic',
          color: 'var(--text2)',
        }}>
          "O advogado que conhece apenas o direito, mal conhece o direito."
          <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 8, fontStyle: 'normal', letterSpacing: 1 }}>
            — Rui Barbosa
          </div>
        </div>
      </main>
    </div>
  )
}
