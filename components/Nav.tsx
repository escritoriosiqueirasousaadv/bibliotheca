'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Painel', icon: '⊞' },
  { href: '/catalogo', label: 'Catálogo', icon: '📚' },
  { href: '/leitura', label: 'Leitura', icon: '📖' },
  { href: '/compras', label: 'Lista de Compras', icon: '🛒' },
  { href: '/relatorios', label: 'Relatórios', icon: '📊' },
  { href: '/mel', label: 'Mel', icon: '🐾' },
]

export default function Nav() {
  const pathname = usePathname()
  return (
    <nav style={{
      background: 'var(--bg2)',
      borderRight: '1px solid var(--border)',
      width: 220,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      padding: '32px 0',
      position: 'fixed',
      top: 0, left: 0,
      zIndex: 100,
    }}>
      <div style={{ padding: '0 24px 32px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 18, letterSpacing: 3 }}>
          BIBLIOTHECA
        </div>
        <div style={{ color: 'var(--text3)', fontSize: 11, marginTop: 4, letterSpacing: 2 }}>
          SIQUEIRA SOUSA
        </div>
      </div>
      <div style={{ flex: 1, padding: '24px 0' }}>
        {links.map(l => {
          const active = pathname === l.href
          return (
            <Link key={l.href} href={l.href} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 24px',
              color: active ? 'var(--gold)' : 'var(--text2)',
              background: active ? 'var(--bg3)' : 'transparent',
              borderLeft: active ? '2px solid var(--gold)' : '2px solid transparent',
              textDecoration: 'none',
              fontSize: 14,
              fontFamily: 'EB Garamond, serif',
              letterSpacing: 0.5,
              transition: 'all 0.2s',
            }}>
              <span style={{ fontSize: 16 }}>{l.icon}</span>
              {l.label}
            </Link>
          )
        })}
      </div>
      <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border)', color: 'var(--text3)', fontSize: 11, letterSpacing: 1, fontStyle: 'italic' }}>
        Dum spiro, spero
      </div>
    </nav>
  )
}
