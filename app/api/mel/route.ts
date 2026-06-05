import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { mensagens, sistema } = await req.json()

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY!,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-opus-4-5',
      max_tokens: 1024,
      system: sistema,
      messages: mensagens.map((m: { role: string; content: string }) => ({
        role: m.role,
        content: m.content,
      })),
    }),
  })

  const data = await res.json()
  const resposta = data.content?.[0]?.text || 'Desculpe, não consegui responder.'
  return NextResponse.json({ resposta })
}
