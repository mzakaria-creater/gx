'use client'

import { useState } from 'react'
import { Webhook, Plus, CheckCircle2, XCircle, Clock, RefreshCw, ChevronDown } from 'lucide-react'
import Header from '@/components/Header'
import { cn } from '@/lib/utils'

const MOCK_HOOKS = [
  {
    id: '1', url: 'https://api.myapp.com/webhooks/p2p',
    events: ['payment.completed', 'payment.failed'],
    status: 'active', lastFired: '2m ago', successRate: 99.1,
  },
  {
    id: '2', url: 'https://staging.myapp.com/hooks',
    events: ['payment.completed', 'refund.issued'],
    status: 'active', lastFired: '15m ago', successRate: 97.4,
  },
  {
    id: '3', url: 'https://logs.myapp.com/webhook',
    events: ['payment.pending'],
    status: 'failing', lastFired: '2h ago', successRate: 42.0,
  },
]

const RECENT_EVENTS = [
  { event: 'payment.completed', id: 'evt_1a2b3c', status: 'delivered', time: '1m ago' },
  { event: 'payment.failed',    id: 'evt_4d5e6f', status: 'delivered', time: '3m ago' },
  { event: 'payment.completed', id: 'evt_7g8h9i', status: 'failed',    time: '8m ago' },
  { event: 'refund.issued',     id: 'evt_j1k2l3', status: 'delivered', time: '12m ago' },
  { event: 'payment.pending',   id: 'evt_m4n5o6', status: 'delivered', time: '20m ago' },
]

export default function WebhooksPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header title="Webhooks" />
      <main className="flex-1 px-4 sm:px-6 py-6 space-y-5">
        {/* Endpoints */}
        <div className="bg-white/3 border border-white/8 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-white/8">
            <p className="text-sm font-medium text-white">Endpoints</p>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-600 text-white text-xs font-medium hover:bg-brand-500 transition-colors">
              <Plus size={13} /> Add Endpoint
            </button>
          </div>
          <div className="divide-y divide-white/5">
            {MOCK_HOOKS.map(hook => (
              <div key={hook.id} className="px-4 sm:px-5 py-4 hover:bg-white/2 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={cn(
                      'w-2 h-2 rounded-full shrink-0',
                      hook.status === 'active' ? 'bg-emerald-400' : 'bg-red-400'
                    )} />
                    <div className="min-w-0">
                      <p className="text-sm text-white font-mono truncate">{hook.url}</p>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {hook.events.map(e => (
                          <span key={e} className="text-[10px] bg-white/8 text-white/50 px-1.5 py-0.5 rounded font-mono">
                            {e}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-white/40 shrink-0">
                    <span>Last: {hook.lastFired}</span>
                    <span className={hook.successRate > 90 ? 'text-emerald-400' : 'text-red-400'}>
                      {hook.successRate}% success
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent events log */}
        <div className="bg-white/3 border border-white/8 rounded-xl overflow-hidden">
          <div className="px-4 sm:px-5 py-4 border-b border-white/8">
            <p className="text-sm font-medium text-white">Event Log</p>
          </div>
          <div className="divide-y divide-white/5">
            {RECENT_EVENTS.map(evt => (
              <div key={evt.id} className="flex items-center gap-4 px-4 sm:px-5 py-3.5 hover:bg-white/2 transition-colors">
                {evt.status === 'delivered'
                  ? <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                  : <XCircle     size={14} className="text-red-400 shrink-0" />
                }
                <span className="text-xs font-mono text-white/70 flex-1 truncate">{evt.event}</span>
                <span className="text-xs font-mono text-white/30 hidden sm:block">{evt.id}</span>
                <span className="text-xs text-white/30 shrink-0">{evt.time}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
