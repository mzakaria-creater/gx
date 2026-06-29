'use client'

import { useEffect, useState, useCallback } from 'react'
import { ArrowUpRight, ArrowDownRight, DollarSign, ArrowLeftRight, CheckCircle2, Zap, RefreshCw, Wifi, WifiOff } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { cn, formatCurrency, formatNumber, formatPercent, timeAgo } from '@/lib/utils'

interface Stats { volume: number; volumeChange: number; txCount: number; txChange: number; successRate: number; avgLatency: number; activeAPIs: number; webhooksFired: number; timestamp: string }
interface Tx { id: string; name: string; amount: number; currency: string; method: string; status: string; createdAt: string }
interface ChartPoint { date: string; volume: number; txCount: number }

const STATUS_STYLES: Record<string, string> = {
  completed: 'bg-emerald-500/15 text-emerald-400',
  pending:   'bg-amber-500/15 text-amber-400',
  failed:    'bg-red-500/15 text-red-400',
}
const METHOD_LABELS: Record<string, string> = { card: 'Card', bank_transfer: 'Bank', wallet: 'Wallet', crypto: 'Crypto' }

export default function DashboardClient() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [txs, setTxs] = useState<Tx[]>([])
  const [chart, setChart] = useState<ChartPoint[]>([])
  const [loading, setLoading] = useState(true)
  const [live, setLive] = useState(true)
  const [lastUpdated, setLastUpdated] = useState('')

  const fetchAll = useCallback(async () => {
    try {
      const [sRes, tRes, cRes] = await Promise.all([fetch('/api/stats'), fetch('/api/transactions?limit=8'), fetch('/api/chart')])
      const [sData, tData, cData] = await Promise.all([sRes.json(), tRes.json(), cRes.json()])
      setStats(sData); setTxs(tData.transactions); setChart(cData.data)
      setLastUpdated(new Date().toLocaleTimeString())
    } catch { /* silent */ } finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])
  useEffect(() => {
    if (!live) return
    const id = setInterval(fetchAll, 10000)
    return () => clearInterval(id)
  }, [live, fetchAll])

  if (loading) return (
    <div className="flex items-center justify-center h-64 text-white/40 text-sm">
      <RefreshCw size={16} className="animate-spin mr-2" /> Loading live data…
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Overview</h2>
          <p className="text-xs text-white/40 mt-0.5">Updated {lastUpdated}</p>
        </div>
        <button onClick={() => setLive(v => !v)}
          className={cn('flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
            live ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-white/5 text-white/40 border-white/10')}>
          {live ? <><Wifi size={12} /><span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span></span>Live</> : <><WifiOff size={12} />Paused</>}
        </button>
      </div>

      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <StatCard label="Total Volume"   value={formatCurrency(stats.volume)} change={stats.volumeChange} icon={<DollarSign size={16}/>}    color="blue"   />
          <StatCard label="Transactions"   value={formatNumber(stats.txCount)}  change={stats.txChange}    icon={<ArrowLeftRight size={16}/>} color="purple" />
          <StatCard label="Success Rate"   value={`${stats.successRate}%`}      change={stats.successRate - 98} icon={<CheckCircle2 size={16}/>}   color="green"  />
          <StatCard label="Avg Latency"    value={`${stats.avgLatency}ms`}      change={null}              icon={<Zap size={16}/>}            color="amber"  />
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white/[0.03] border border-white/[0.08] rounded-xl p-4 sm:p-5">
          <p className="text-sm font-medium text-white mb-4">Volume (14 days)</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chart} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#4c6ef5" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4c6ef5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10"/>
              <XAxis dataKey="date" tick={{fontSize:10,fill:'#ffffff40'}} tickLine={false} axisLine={false} tickFormatter={v=>v.slice(5)} interval="preserveStartEnd"/>
              <YAxis tick={{fontSize:10,fill:'#ffffff40'}} tickLine={false} axisLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}k`}/>
              <Tooltip contentStyle={{background:'#0f1117',border:'1px solid #ffffff15',borderRadius:8,fontSize:12}} labelStyle={{color:'#ffffff80'}} formatter={(v:number)=>[formatCurrency(v),'Volume']}/>
              <Area type="monotone" dataKey="volume" stroke="#4c6ef5" strokeWidth={2} fill="url(#volGrad)" dot={false} activeDot={{r:4,fill:'#4c6ef5'}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-4 sm:p-5">
          <p className="text-sm font-medium text-white mb-4">Tx Count (14 days)</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chart} margin={{ top: 0, right: 0, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false}/>
              <XAxis dataKey="date" tick={{fontSize:10,fill:'#ffffff40'}} tickLine={false} axisLine={false} tickFormatter={v=>v.slice(5)} interval="preserveStartEnd"/>
              <YAxis tick={{fontSize:10,fill:'#ffffff40'}} tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={{background:'#0f1117',border:'1px solid #ffffff15',borderRadius:8,fontSize:12}} labelStyle={{color:'#ffffff80'}} formatter={(v:number)=>[formatNumber(v),'Transactions']}/>
              <Bar dataKey="txCount" fill="#4c6ef5" radius={[3,3,0,0]} opacity={0.85}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-white/[0.08]">
          <p className="text-sm font-medium text-white">Recent Transactions</p>
          <a href="/transactions" className="text-xs text-brand-400 hover:text-brand-300 transition-colors">View all →</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.05]">
                {['ID','Name','Amount','Method','Status','Time'].map(h => (
                  <th key={h} className="text-left px-4 sm:px-5 py-3 text-xs font-medium text-white/40 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {txs.map((tx,i) => (
                <tr key={tx.id} className={cn('border-b border-white/[0.05] hover:bg-white/[0.03] transition-colors', i===txs.length-1&&'border-0')}>
                  <td className="px-4 sm:px-5 py-3 font-mono text-xs text-white/50 whitespace-nowrap">{tx.id.slice(0,12)}</td>
                  <td className="px-4 sm:px-5 py-3 text-white/80 whitespace-nowrap">{tx.name}</td>
                  <td className="px-4 sm:px-5 py-3 text-white font-medium whitespace-nowrap">{formatCurrency(tx.amount,tx.currency)}</td>
                  <td className="px-4 sm:px-5 py-3 whitespace-nowrap"><span className="text-xs text-white/50">{METHOD_LABELS[tx.method]??tx.method}</span></td>
                  <td className="px-4 sm:px-5 py-3 whitespace-nowrap">
                    <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium',STATUS_STYLES[tx.status]??'bg-white/10 text-white/50')}>{tx.status}</span>
                  </td>
                  <td className="px-4 sm:px-5 py-3 text-xs text-white/40 whitespace-nowrap">{timeAgo(tx.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

interface StatCardProps { label: string; value: string; change: number|null; icon: React.ReactNode; color: 'blue'|'purple'|'green'|'amber' }
const COLOR_MAP = { blue:'bg-blue-500/15 text-blue-400', purple:'bg-purple-500/15 text-purple-400', green:'bg-emerald-500/15 text-emerald-400', amber:'bg-amber-500/15 text-amber-400' }

function StatCard({ label, value, change, icon, color }: StatCardProps) {
  const positive = change !== null && change >= 0
  return (
    <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-white/40 font-medium">{label}</span>
        <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center',COLOR_MAP[color])}>{icon}</div>
      </div>
      <p className="text-xl sm:text-2xl font-bold text-white tracking-tight">{value}</p>
      {change !== null && (
        <p className={cn('flex items-center gap-1 text-xs mt-1.5 font-medium',positive?'text-emerald-400':'text-red-400')}>
          {positive?<ArrowUpRight size={12}/>:<ArrowDownRight size={12}/>}
          {formatPercent(change)} vs last period
        </p>
      )}
    </div>
  )
}
