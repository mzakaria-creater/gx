import { NextResponse } from 'next/server'

const NAMES = ['Ali Hassan','Sara Omar','Mohammed Khalid','Fatima Nasser','Youssef Ahmed','Layla Ibrahim','Karim Saleh','Nour Mahmoud','Tariq Hassan','Rania Ali']
const METHODS = ['card','bank_transfer','wallet','crypto']
const STATUSES = ['completed','completed','completed','pending','failed']
const CURRENCIES = ['USD','EUR','SAR','AED','GBP']

function randomTx(i: number) {
  const now = new Date()
  now.setMinutes(now.getMinutes() - i * Math.floor(Math.random() * 8 + 1))
  return {
    id: `txn_${Math.random().toString(36).substring(2, 10)}`,
    name: NAMES[Math.floor(Math.random() * NAMES.length)],
    amount: parseFloat((Math.random() * 4800 + 20).toFixed(2)),
    currency: CURRENCIES[Math.floor(Math.random() * CURRENCIES.length)],
    method: METHODS[Math.floor(Math.random() * METHODS.length)],
    status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
    createdAt: now.toISOString(),
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const limit = parseInt(searchParams.get('limit') ?? '10')
  return NextResponse.json({ transactions: Array.from({ length: limit }, (_, i) => randomTx(i)), total: 1847 })
}
