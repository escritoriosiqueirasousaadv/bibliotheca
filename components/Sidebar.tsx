'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const nav = [
  { href: '/', label: 'Painel', icon: '⊞' },
  { href: '/catalogo', label: 'Catálogo', icon: '◈' },
  { href: '/leitura', label: 'Leituras', icon: '◉' },
  { href: '/compras', label: 'Lista de Compras', icon: '◎' },
  { href: '/relatorios', label: 'Relatórios', icon: '◇' },
  { href: '/mel', label: 'Mel', icon: '✦' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, bottom: 0, width: '240px',
      background: 'var(--bg-card)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      padding: '0',
      zIndex: 100,
    }}>
      {/* Header */}
      <div style={{
        padding: '2rem 1.5rem 1.5rem',
        borderBottom: '1px solid var(--border)',
        textAlign: 'center',
      }}>
        <div style={{
          fontFamily: 'Cinzel, serif',
          fontSize: '1.3rem',
          color: 'var(--gold)',
          letterSpacing: '0.1em',
          marginBottom: '0.25rem',
        }}>
          BIBLIOTHECA
        </div>
        <div style={{
          fontSize: '0.7rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          fontFamily: 'EB Garamond, serif',
        }}>
          Siqueira & Sousa
        </div>
        <div style={{
          marginTop: '0.75rem',
          fontSize: '0.65rem',
          color: 'var(--text-dim)',
          fontStyle: 'italic',
          fontFamily: 'EB Garamond, serif',
        }}>
          Lex · Sapientia · Libertas
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '1rem 0' }}>
        {nav.map(item => {
          const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
          return (
            <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.65rem 1.5rem',
                color: active ? 'var(--gold)' : 'var(--text-muted)',
                background: active ? 'rgba(200,169,110,0.08)' : 'transparent',
                borderLeft: active ? '2px solid var(--gold)' : '2px solid transparent',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
                fontFamily: 'EB Garamond, serif',
                fontSize: '0.95rem',
                letterSpacing: '0.03em',
              }}>
                <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>{item.icon}</span>
                {item.label}
                {item.label === 'Mel' && (
                  <span style={{
                    marginLeft: 'auto',
                    fontSize: '0.6rem',
                    background: 'var(--gold)',
                    color: 'var(--bg)',
                    padding: '1px 5px',
                    borderRadius: '8px',
                    fontFamily: 'Cinzel, serif',
                    letterSpacing: '0.05em',
                  }}>IA</span>
                )}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{
        padding: '1rem 1.5rem',
        borderTop: '1px solid var(--border)',
        fontSize: '0.7rem',
        color: 'var(--text-dim)',
        textAlign: 'center',
        fontStyle: 'italic',
        fontFamily: 'EB Garamond, serif',
      }}>
        Dum spiro, spero
      </div>
    </aside>
  )
}
