'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { Bell, ArrowDownLeft, ArrowUpRight, MessageSquare, X, RefreshCw } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { cn, timeAgo } from '@/lib/utils'
import type { MavenTransaction, MavenPayoutTransaction, InboundSms } from '@/lib/types'

type Tab = 'deposits' | 'payouts' | 'sms'

export default function LiveAlertCenter() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<Tab>('deposits')
  const [deposits, setDeposits] = useState<MavenTransaction[]>([])
  const [payouts, setPayouts] = useState<MavenPayoutTransaction[]>([])
  const [sms, setSms] = useState<InboundSms[]>([])
  const [loading, setLoading] = useState(true)
  const panelRef = useRef<HTMLDivElement>(null)

  const pendingCount = deposits.length + payouts.length

  const fetchAll = useCallback(async () => {
    const [dRes, pRes, sRes] = await Promise.all([
      supabase
        .from('maven_transactions')
        .select('tx_id, ontarget_ref, amount, master_merchant, status, modified_utc, created_utc')
        .eq('status', 'PENDING')
        .in('master_merchant', ['NGPay', 'PayFuture'])
        .order('modified_utc', { ascending: false })
        .limit(25),
      supabase
        .from('maven_payout_transactions')
        .select('tx_id, ontarget_ref, amount, status, modified_utc, created_utc')
        .eq('status', 'PENDING')
        .order('modified_utc', { ascending: false })
        .limit(25),
      supabase
        .from('inbound_sms')
        .select('id, body, amount, wallet_number, matched, received_at')
        .eq('matched', true)
        .order('received_at', { ascending: false })
        .limit(12),
    ])
    if (dRes.data) setDeposits(dRes.data as MavenTransaction[])
    if (pRes.data) setPayouts(pRes.data as MavenPayoutTransaction[])
    if (sRes.data) setSms(sRes.data as InboundSms[])
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchAll()

    const depositCh = supabase
      .channel('alert-deposits')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'maven_transactions' }, fetchAll)
      .subscribe()

    const payoutCh = supabase
      .channel('alert-payouts')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'maven_payout_transactions' }, fetchAll)
      .subscribe()

    const smsCh = supabase
      .channel('alert-sms')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'inbound_sms' }, fetchAll)
      .subscribe()

    return () => {
      supabase.removeChannel(depositCh)
      supabase.removeChannel(payoutCh)
      supabase.removeChannel(smsCh)
    }
  }, [fetchAll])

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false)
    }
    if (open) document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const TABS: { key: Tab; label: string; count: number }[] = [
    { key: 'deposits', label: 'Deposits', count: deposits.length },
    { key: 'payouts',  label: 'Payouts',  count: payouts.length  },
    { key: 'sms',      label: 'SMS',      count: sms.length      },
  ]

  return (
    <div className="relative" ref={panelRef}>
      {/* Bell trigger */}
      <button
        onClick={() => setOpen(v => !v)}
        className="relative p-1.5 rounded-md text-white/60 hover:text-white hover:bg-white/10 transition-colors"
        aria-label="Alert center"
      >
        <Bell size={18} />
        {pendingCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 flex items-center justify-center bg-amber-500 text-[9px] font-bold text-black rounded-full px-1 leading-none">
            {pendingCount > 99 ? '99+' : pendingCount}
          </span>
        )}
      </button>

      {/* Dropdown panel */}
      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 sm:w-[22rem] bg-[#0f1117] border border-white/10 rounded-xl shadow-2xl shadow-black/60 z-50 overflow-hidden">

          {/* Panel header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <Bell size={13} className="text-amber-400" />
              <span className="text-sm font-semibold text-white">Live Alert Center</span>
              {pendingCount > 0 && (
                <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-400 text-[10px] font-bold rounded-full">
                  {pendingCount} pending
                </span>
              )}
            </div>
            <div className="flex items-center gap-0.5">
              <button onClick={fetchAll} className="p-1.5 rounded-md text-white/30 hover:text-white/70 transition-colors" title="Refresh">
                <RefreshCw size={12} />
              </button>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-md text-white/30 hover:text-white/70 transition-colors">
                <X size={12} />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-white/[0.08]">
            {TABS.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  'flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-medium transition-all',
                  tab === t.key
                    ? 'text-white border-b-2 border-brand-500 -mb-px'
                    : 'text-white/40 hover:text-white/70 border-b-2 border-transparent',
                )}
              >
                {t.label}
                {t.count > 0 && (
                  <span className={cn(
                    'px-1.5 py-0.5 rounded-full text-[9px] font-bold',
                    tab === t.key ? 'bg-brand-600/80 text-white' : 'bg-white/10 text-white/40',
                  )}>
                    {t.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* List */}
          <div className="max-h-72 overflow-y-auto divide-y divide-white/[0.05]">
            {loading ? (
              <div className="flex items-center justify-center h-20 text-white/30 text-xs gap-2">
                <RefreshCw size={12} className="animate-spin" /> Loading…
              </div>
            ) : tab === 'deposits' ? (
              deposits.length === 0 ? <Empty label="No pending deposits" /> : deposits.map(tx => (
                <AlertRow
                  key={tx.tx_id}
                  icon={<ArrowDownLeft size={13} className="text-amber-400" />}
                  iconBg="bg-amber-500/15"
                  ref_={tx.ontarget_ref || tx.tx_id}
                  amount={`${tx.amount?.toLocaleString('en-EG')} EGP`}
                  amountColor="text-amber-400"
                  meta={tx.master_merchant}
                  time={tx.modified_utc || tx.created_utc}
                />
              ))
            ) : tab === 'payouts' ? (
              payouts.length === 0 ? <Empty label="No pending payouts" /> : payouts.map(tx => (
                <AlertRow
                  key={tx.tx_id}
                  icon={<ArrowUpRight size={13} className="text-blue-400" />}
                  iconBg="bg-blue-500/15"
                  ref_={tx.ontarget_ref || tx.tx_id}
                  amount={`${tx.amount?.toLocaleString('en-EG')} EGP`}
                  amountColor="text-blue-400"
                  meta="Payout"
                  time={tx.modified_utc || tx.created_utc}
                />
              ))
            ) : (
              sms.length === 0 ? <Empty label="No recent SMS matches" /> : sms.map(s => (
                <div key={s.id} className="flex items-start gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors">
                  <div className="w-7 h-7 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0 mt-0.5">
                    <MessageSquare size={13} className="text-emerald-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] text-white/70 leading-relaxed line-clamp-2">{s.body}</p>
                    <div className="flex items-center flex-wrap gap-x-1.5 mt-1">
                      {s.amount != null && <span className="text-[10px] text-emerald-400 font-medium">{s.amount.toLocaleString('en-EG')} EGP</span>}
                      {s.wallet_number && (
                        <>
                          <span className="text-white/20">·</span>
                          <span className="text-[10px] text-white/30 font-mono">
                            {s.wallet_number.replace(/^(\d{3})\d+(\d{4})$/, '$1****$2')}
                          </span>
                        </>
                      )}
                      <span className="text-white/20">·</span>
                      <span className="text-[10px] text-white/40">{timeAgo(s.received_at)}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/[0.08]">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] text-white/30">Realtime</span>
            </div>
            <a href="/mismatches" className="text-[10px] text-brand-400 hover:text-brand-300 transition-colors">
              Mismatch Detector →
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

interface AlertRowProps {
  icon: React.ReactNode
  iconBg: string
  ref_: string
  amount: string
  amountColor: string
  meta: string
  time: string
}

function AlertRow({ icon, iconBg, ref_, amount, amountColor, meta, time }: AlertRowProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors">
      <div className={cn('w-7 h-7 rounded-full flex items-center justify-center shrink-0', iconBg)}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono text-white/80 truncate">{ref_}</span>
          <span className={cn('text-xs font-semibold shrink-0', amountColor)}>{amount}</span>
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-[10px] text-white/40">{meta}</span>
          <span className="text-white/20">·</span>
          <span className="text-[10px] text-white/40">{timeAgo(time)}</span>
        </div>
      </div>
    </div>
  )
}

function Empty({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center h-20 text-white/25 text-xs">{label}</div>
  )
}
