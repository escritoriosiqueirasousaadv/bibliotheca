import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bibliotheca — Siqueira Sousa',
  description: 'Acervo pessoal de livros',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
