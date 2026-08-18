import { NextResponse } from 'next/server'

export async function GET() {
  const days = 14
  const now = new Date()
  const data = Array.from({ length: days }, (_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() - (days - 1 - i))
    const base = 130000 + Math.sin(i * 0.6) * 30000
    const volume = parseFloat((base + Math.random() * 20000).toFixed(2))
    return { date: d.toISOString().slice(0, 10), volume, txCount: Math.floor(volume / 95 + Math.random() * 100) }
  })
  return NextResponse.json({ data })
}
