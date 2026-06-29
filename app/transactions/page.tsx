'use client'

import { useEffect, useState, useCallback } from 'react'
import { RefreshCw, ArrowUpRight, ArrowDownRight, Search, Filter } from 'lucide-react'
import { cn, formatCurrency, timeAgo } from '@/lib/utils'
import Header from '@/components/Header'

interface Tx {
  id: string
  name: string
  amount: number
  currency: string
  method: string
  status: string
  createdAt: string
}

const STATUS_STYLES: Record<string, string> = {
  completed: 'bg-emerald-500/15 text-emerald-400',
  pending:   'bg-amber-500/15 text-amber-400',
  failed:    'bg-red-500/15 text-red-400',
}

const METHOD_LABELS: Record<string, string> = {
  card: 'Card',
  bank_transfer: 'Bank Transfer',
  wallet: 'Wallet',
  crypto: 'Crypto',
}

export default function TransactionsPage() {
  const [txs, setTxs] = useState<Tx[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const fetch_ = useCallback(async () => {
    const res = await fetch('/api/transactions?limit=20')
    const data = await res.json()
    setTxs(data.transactions)
    setLoading(false)
  }, [])

  useEffect(() => { fetch_() }, [fetch_])
  useEffect(() => {
    const id = setInterval(fetch_, 15000)
    return () => clearInterval(id)
  }, [fetch_])

  const filtered = txs.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.id.includes(search)
    const matchFilter = filter === 'all' || t.status === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="flex flex-col flex-1">
      <Header title="Transactions" />
      <main className="flex-1 px-4 sm:px-6 py-6 space-y-5">
        {/* Filters row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Search by name or ID…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-500/50 focus:bg-white/8 transition-all"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'completed', 'pending', 'failed'].map(s => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={cn(
                  'px-3 py-2 rounded-lg text-xs font-medium capitalize transition-all',
                  filter === s
                    ? 'bg-brand-600 text-white'
                    : 'bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-white'
                )}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            onClick={fetch_}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white/50 text-xs hover:bg-white/10 hover:text-white transition-all"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Table */}
        <div className="bg-white/3 border border-white/8 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="border-b border-white/8">
                  {['Transaction ID', 'Name', 'Amount', 'Method', 'Status', 'Time'].map(h => (
                    <th key={h} className="text-left px-4 sm:px-5 py-3.5 text-xs font-medium text-white/40 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-white/30 text-sm">
                      <RefreshCw size={16} className="animate-spin inline mr-2" />Loading…
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-white/30 text-sm">
                      No transactions found
                    </td>
                  </tr>
                ) : filtered.map((tx, i) => (
                  <tr key={tx.id} className={cn('border-b border-white/5 hover:bg-white/3 transition-colors', i === filtered.length - 1 && 'border-0')}>
                    <td className="px-4 sm:px-5 py-3.5 font-mono text-xs text-white/50">{tx.id}</td>
                    <td className="px-4 sm:px-5 py-3.5 text-white/80 font-medium">{tx.name}</td>
                    <td className="px-4 sm:px-5 py-3.5 text-white font-semibold">
                      {formatCurrency(tx.amount, tx.currency)}
                    </td>
                    <td className="px-4 sm:px-5 py-3.5 text-white/50 text-xs">{METHOD_LABELS[tx.method] ?? tx.method}</td>
                    <td className="px-4 sm:px-5 py-3.5">
                      <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', STATUS_STYLES[tx.status] ?? 'bg-white/10 text-white/50')}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="px-4 sm:px-5 py-3.5 text-xs text-white/40">{timeAgo(tx.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
