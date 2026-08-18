'use client'

import { useState } from 'react'
import { KeyRound, Copy, Eye, EyeOff, Plus, Trash2, Check, ShieldCheck } from 'lucide-react'
import Header from '@/components/Header'
import { cn } from '@/lib/utils'

interface ApiKey {
  id: string
  name: string
  key: string
  env: 'live' | 'sandbox'
  createdAt: string
  lastUsed: string | null
  requests: number
}

const MOCK_KEYS: ApiKey[] = [
  { id: '1', name: 'Production App',  key: 'sk_live_x7k2m9p4r8q1n5t3w6y0j',   env: 'live',    createdAt: '2026-01-10', lastUsed: '2026-06-29', requests: 148320 },
  { id: '2', name: 'Mobile App',      key: 'sk_live_m3n7b2s5f9h1k4p6t8x0c',   env: 'live',    createdAt: '2026-02-15', lastUsed: '2026-06-29', requests: 87450 },
  { id: '3', name: 'Testing',         key: 'sk_test_a1b2c3d4e5f6g7h8i9j0k1', env: 'sandbox', createdAt: '2026-03-01', lastUsed: '2026-06-28', requests: 9210 },
]

function maskKey(key: string) {
  return key.slice(0, 12) + '••••••••••••' + key.slice(-4)
}

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKey[]>(MOCK_KEYS)
  const [visible, setVisible] = useState<Set<string>>(new Set())
  const [copied, setCopied] = useState<string | null>(null)

  function toggleVisible(id: string) {
    setVisible(v => {
      const n = new Set(v)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
  }

  function copyKey(id: string, key: string) {
    navigator.clipboard.writeText(key)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  function deleteKey(id: string) {
    setKeys(k => k.filter(x => x.id !== id))
  }

  return (
    <div className="flex flex-col flex-1">
      <Header title="API Keys" />
      <main className="flex-1 px-4 sm:px-6 py-6 space-y-5">
        {/* Info banner */}
        <div className="flex items-start gap-3 bg-brand-600/10 border border-brand-500/20 rounded-xl px-4 py-3.5">
          <ShieldCheck size={16} className="text-brand-400 mt-0.5 shrink-0" />
          <p className="text-xs text-white/60 leading-relaxed">
            Keep your API keys secret. Never expose them in client-side code or public repos.
            Use <code className="bg-white/10 px-1 py-0.5 rounded text-brand-300">sk_test_</code> keys for development.
          </p>
        </div>

        {/* Keys list */}
        <div className="bg-white/3 border border-white/8 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-white/8">
            <p className="text-sm font-medium text-white">Your API Keys</p>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-600 text-white text-xs font-medium hover:bg-brand-500 transition-colors">
              <Plus size={13} /> New Key
            </button>
          </div>
          <div className="divide-y divide-white/5">
            {keys.map(key => (
              <div key={key.id} className="px-4 sm:px-5 py-4 hover:bg-white/2 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-9 h-9 rounded-lg bg-brand-600/20 flex items-center justify-center shrink-0">
                      <KeyRound size={15} className="text-brand-400" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium text-white">{key.name}</span>
                        <span className={cn(
                          'text-[10px] px-1.5 py-0.5 rounded-full font-semibold uppercase tracking-wide',
                          key.env === 'live' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'
                        )}>
                          {key.env}
                        </span>
                      </div>
                      <p className="text-xs text-white/40 mt-0.5">
                        {key.requests.toLocaleString()} requests · Created {key.createdAt}
                        {key.lastUsed && ` · Last used ${key.lastUsed}`}
                      </p>
                    </div>
                  </div>

                  {/* Key value */}
                  <div className="flex items-center gap-2 bg-black/30 border border-white/8 rounded-lg px-3 py-2 min-w-0 sm:max-w-xs w-full sm:w-auto">
                    <code className="text-xs text-white/60 flex-1 truncate font-mono">
                      {visible.has(key.id) ? key.key : maskKey(key.key)}
                    </code>
                    <button onClick={() => toggleVisible(key.id)} className="text-white/30 hover:text-white/70 transition-colors shrink-0">
                      {visible.has(key.id) ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                    <button onClick={() => copyKey(key.id, key.key)} className="text-white/30 hover:text-white/70 transition-colors shrink-0">
                      {copied === key.id ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                    </button>
                  </div>

                  <button
                    onClick={() => deleteKey(key.id)}
                    className="text-white/20 hover:text-red-400 transition-colors p-1.5 shrink-0"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
