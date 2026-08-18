'use client'

import { useEffect, useState, useCallback } from 'react'
import { RefreshCw } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts'
import Header from '@/components/Header'
import { formatCurrency } from '@/lib/utils'

const COLORS = ['#4c6ef5', '#7950f2', '#12b886', '#f59f00']
const METHODS = [
  { name: 'Card',          value: 52 },
  { name: 'Bank Transfer', value: 28 },
  { name: 'Wallet',        value: 14 },
  { name: 'Crypto',        value: 6  },
]

interface ChartPoint { date: string; volume: number; txCount: number }

export default function AnalyticsPage() {
  const [chart, setChart] = useState<ChartPoint[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    const res = await fetch('/api/chart')
    const data = await res.json()
    setChart(data.data)
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  return (
    <div className="flex flex-col flex-1">
      <Header title="Analytics" />
      <main className="flex-1 px-4 sm:px-6 py-6 space-y-5">

        {/* KPI row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Volume (14d)', value: '$2.1M' },
            { label: 'Transactions (14d)', value: '21,480' },
            { label: 'Avg Order Value',    value: '$98.5' },
            { label: 'Chargeback Rate',    value: '0.12%' },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white/3 border border-white/8 rounded-xl p-4">
              <p className="text-xs text-white/40 mb-1.5">{label}</p>
              <p className="text-xl font-bold text-white">{value}</p>
            </div>
          ))}
        </div>

        {/* Volume trend */}
        <div className="bg-white/3 border border-white/8 rounded-xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-white">Volume Trend</p>
            {loading && <RefreshCw size={13} className="animate-spin text-white/30" />}
          </div>
          {!loading && (
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={chart} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#ffffff40' }} tickLine={false} axisLine={false}
                  tickFormatter={v => v.slice(5)} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 10, fill: '#ffffff40' }} tickLine={false} axisLine={false}
                  tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ background: '#0f1117', border: '1px solid #ffffff15', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#ffffff80' }}
                  formatter={(v: number) => [formatCurrency(v), 'Volume']}
                />
                <Line type="monotone" dataKey="volume" stroke="#4c6ef5" strokeWidth={2}
                  dot={false} activeDot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {/* Payment method breakdown */}
          <div className="bg-white/3 border border-white/8 rounded-xl p-4 sm:p-5">
            <p className="text-sm font-medium text-white mb-4">Payment Methods</p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <ResponsiveContainer width={180} height={180}>
                <PieChart>
                  <Pie data={METHODS} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                    {METHODS.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 w-full">
                {METHODS.map(({ name, value }, i) => (
                  <div key={name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: COLORS[i] }} />
                      <span className="text-xs text-white/60">{name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${value}%`, background: COLORS[i] }} />
                      </div>
                      <span className="text-xs text-white/50 w-8 text-right">{value}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Geo breakdown placeholder */}
          <div className="bg-white/3 border border-white/8 rounded-xl p-4 sm:p-5">
            <p className="text-sm font-medium text-white mb-4">Top Countries</p>
            <div className="space-y-3">
              {[
                { country: '🇸🇦 Saudi Arabia', pct: 38, volume: '$812k' },
                { country: '🇦🇪 UAE',           pct: 26, volume: '$551k' },
                { country: '🇪🇬 Egypt',         pct: 17, volume: '$361k' },
                { country: '🇰🇼 Kuwait',        pct: 11, volume: '$233k' },
                { country: '🇯🇴 Jordan',        pct: 8,  volume: '$170k' },
              ].map(({ country, pct, volume }) => (
                <div key={country} className="flex items-center gap-3">
                  <span className="text-sm text-white/70 w-36 shrink-0">{country}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full rounded-full bg-brand-500" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs text-white/40 w-12 text-right shrink-0">{volume}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
