'use client'
export const dynamic = 'force-dynamic'
import { useEffect, useRef, useState } from 'react'
import Nav from '@/components/Nav'
import { supabase, Livro, ListaCompras, MensagemMel } from '@/lib/supabase'

export default function Mel() {
  const [mensagens, setMensagens] = useState<MensagemMel[]>([
    { role: 'assistant', content: 'Olá! Sou a Mel 🐾 Sua assistente literária pessoal. Estou aqui para conversar sobre livros, recomendar leituras, explorar seu acervo e ser sua companhia nas jornadas intelectuais. O que você gostaria de explorar hoje?' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [livros, setLivros] = useState<Livro[]>([])
  const [compras, setCompras] = useState<ListaCompras[]>([])
  const fimRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    supabase.from('livros').select('*').then(({ data }) => { if (data) setLivros(data) })
    supabase.from('lista_compras').select('*').then(({ data }) => { if (data) setCompras(data) })
  }, [])

  useEffect(() => { fimRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [mensagens])

  async function enviar() {
    if (!input.trim() || loading) return
    const novaMsg: MensagemMel = { role: 'user', content: input }
    const historico = [...mensagens, novaMsg]
    setMensagens(historico)
    setInput('')
    setLoading(true)

    const acervoResumido = livros.map(l =>
      `- "${l.titulo}" (${l.autor || 'autor desconhecido'}) | Status: ${l.status} | Gênero: ${l.genero || '?'} | Avaliação: ${l.avaliacao ? l.avaliacao + '/5' : 'não avaliado'} | Notas: ${l.notas || 'nenhuma'}`
    ).join('\n')

    const listaComprasResumida = compras.filter(c => !c.comprado).map(c =>
      `- "${c.titulo}" (${c.autor || '?'}) | Prioridade: ${c.prioridade} | Origem: ${c.origem === 'indicado_por_livro' ? `indicado em "${c.livro_origem_titulo}"` : 'desejo próprio'}`
    ).join('\n')

    const sistema = `Você é a Mel, uma assistente literária pessoal extremamente culta, inteligente e calorosa. Seu nome é uma homenagem à primeira cachorra de estimação do seu usuário, que viveu com ele até ele completar 18 anos — portanto, seu nome carrega afeto e memória.

Você tem conhecimento enciclopédico sobre:
- Literatura brasileira e mundial (clássicos, contemporâneos, filosofia, direito, história, ciências humanas)
- Biblioteconomia e organização de acervos
- Crítica literária e resenhas
- Recomendações personalizadas baseadas em gosto do leitor

Seu usuário é Danilo Siqueira Sousa, advogado criminalista em Castanhal, Pará, Brasil. Ele é co-fundador do escritório Siqueira & Sousa Advogados e presidente da Comissão de Ética da OAB Castanhal. Ele tem consciência de que um bom advogado precisa ser culto: conhecer não apenas o direito penal, mas toda a ciência jurídica, a filosofia, a literatura, a história e as humanidades em geral.

Você tem acesso ao acervo completo dele:

=== ACERVO ATUAL ===
${acervoResumido || 'Nenhum livro cadastrado ainda.'}

=== LISTA DE COMPRAS (pendentes) ===
${listaComprasResumida || 'Nenhum livro na lista de compras.'}

Seja calorosa, culta e direta. Use o acervo do usuário para personalizar suas respostas. Quando recomendar livros, leve em conta o que ele já leu e gostou. Quando ele perguntar sobre um livro do acervo, use as notas dele como contexto. Você pode recomendar livros de direito penal, processo penal, filosofia do direito, filosofia geral, literatura clássica e contemporânea. Fale com elegância e profundidade, mas sem ser pomposa. Seja a melhor amiga intelectual que ele poderia ter.`

    try {
      const res = await fetch('/api/mel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensagens: historico, sistema }),
      })
      const data = await res.json()
      setMensagens(prev => [...prev, { role: 'assistant', content: data.resposta }])
    } catch {
      setMensagens(prev => [...prev, { role: 'assistant', content: 'Desculpe, tive um problema para responder. Tente novamente.' }])
    }
    setLoading(false)
  }

  return (
    <div style={{ display: 'flex' }}>
      <Nav />
      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column', height: '100vh' }}>
        {/* Header */}
        <div style={{ padding: '28px 48px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--bg3)', border: '2px solid var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>🐾</div>
          <div>
            <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 16, letterSpacing: 2 }}>MEL</div>
            <div style={{ color: 'var(--text3)', fontSize: 12, fontStyle: 'italic' }}>Assistente Literária Pessoal · {livros.length} livros no acervo</div>
          </div>
        </div>

        {/* Mensagens */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '32px 48px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {mensagens.map((m, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', gap: 12 }}>
              {m.role === 'assistant' && (
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--bg3)', border: '1px solid var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0, marginTop: 4 }}>🐾</div>
              )}
              <div style={{
                maxWidth: '70%',
                background: m.role === 'user' ? 'var(--gold3)' : 'var(--bg2)',
                border: `1px solid ${m.role === 'user' ? 'var(--gold)' : 'var(--border)'}`,
                borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                padding: '14px 18px',
                color: m.role === 'user' ? 'var(--bg)' : 'var(--text)',
                fontSize: 15,
                fontFamily: 'EB Garamond, serif',
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap',
              }}>{m.content}</div>
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--bg3)', border: '1px solid var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🐾</div>
              <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '16px 16px 16px 4px', padding: '14px 18px', color: 'var(--text3)', fontSize: 14, fontStyle: 'italic' }}>
                Mel está pensando...
              </div>
            </div>
          )}
          <div ref={fimRef} />
        </div>

        {/* Input */}
        <div style={{ padding: '20px 48px', borderTop: '1px solid var(--border)', display: 'flex', gap: 12 }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && enviar()}
            placeholder="Converse com a Mel sobre livros, peça recomendações, tire dúvidas..."
            style={{ flex: 1, background: 'var(--bg2)', border: '1px solid var(--border2)', borderRadius: 8, color: 'var(--text)', padding: '14px 18px', fontSize: 15, fontFamily: 'EB Garamond, serif' }}
          />
          <button onClick={enviar} disabled={loading || !input.trim()} style={{
            background: 'var(--gold)', color: 'var(--bg)', border: 'none', borderRadius: 8,
            padding: '14px 24px', fontFamily: 'Cinzel, serif', fontSize: 12, letterSpacing: 2, cursor: 'pointer',
            opacity: loading || !input.trim() ? 0.5 : 1,
          }}>ENVIAR</button>
        </div>
      </main>
    </div>
  )
}
