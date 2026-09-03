'use client'

import { useEffect, useState, useCallback } from 'react'
import {
  AlertTriangle, RefreshCw, ShieldAlert, MessageSquare,
  GitMerge, CheckCircle2, Clock, ChevronRight,
} from 'lucide-react'
import { supabase, supabaseOld } from '@/lib/supabase'
import { cn, timeAgo } from '@/lib/utils'
import type { MavenTransaction, InboundSms, SyncGapRow, UndocumentedTx, SmsMismatchTx } from '@/lib/types'

type ActiveTab = 'undocumented' | 'sms_mismatch' | 'sync_gaps'

const MISMATCH_STATUS: Record<string, { label: string; cls: string }> = {
  UNDOCUMENTED: { label: 'UNDOCUMENTED', cls: 'bg-red-500/15 text-red-400 border border-red-500/30' },
  SMS_MISMATCH:  { label: 'SMS MISMATCH', cls: 'bg-amber-500/15 text-amber-400 border border-amber-500/30' },
  SYNC_GAP:      { label: 'SYNC GAP',     cls: 'bg-blue-500/15 text-blue-400 border border-blue-500/30'  },
}

export default function MismatchClient() {
  const [tab, setTab] = useState<ActiveTab>('undocumented')
  const [loading, setLoading] = useState(false)
  const [lastRun, setLastRun] = useState<string | null>(null)

  const [undocumented, setUndocumented] = useState<UndocumentedTx[]>([])
  const [smsMismatches, setSmsMismatches] = useState<SmsMismatchTx[]>([])
  const [syncGaps, setSyncGaps] = useState<SyncGapRow[]>([])

  const runDetection = useCallback(async () => {
    setLoading(true)
    try {
      await Promise.all([fetchUndocumented(), fetchSmsMismatches(), fetchSyncGaps()])
      setLastRun(new Date().toLocaleTimeString())
    } finally {
      setLoading(false)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // ── A. Transactions with no audit trail ──────────────────────────────────
  async function fetchUndocumented() {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()

    const [txRes, logRes] = await Promise.all([
      supabase
        .from('maven_transactions')
        .select('tx_id, ontarget_ref, status, amount, master_merchant, modified_utc, created_utc')
        .eq('master_merchant', 'NGPay')
        .in('status', ['PAID', 'DECLINED'])
        .gte('modified_utc', since)
        .order('modified_utc', { ascending: false })
        .limit(100),
      supabase
        .from('deposit_decision_log')
        .select('tx_id')
        .gte('created_at', since),
    ])

    if (!txRes.data) return
    const loggedIds = new Set((logRes.data ?? []).map(r => r.tx_id))
    const results = (txRes.data as MavenTransaction[])
      .filter(tx => !loggedIds.has(tx.tx_id))
      .map(tx => ({ ...tx, mismatch_type: 'UNDOCUMENTED' as const }))
    setUndocumented(results)
  }

  // ── B. DECLINED with matching SMS amount ─────────────────────────────────
  async function fetchSmsMismatches() {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    const windowMs = 30 * 60 * 1000 // 30 minutes

    const [txRes, smsRes] = await Promise.all([
      supabase
        .from('maven_transactions')
        .select('tx_id, ontarget_ref, status, amount, master_merchant, modified_utc, created_utc')
        .eq('status', 'DECLINED')
        .gte('modified_utc', since)
        .order('modified_utc', { ascending: false })
        .limit(200),
      supabase
        .from('inbound_sms')
        .select('id, body, amount, wallet_number, matched, received_at')
        .eq('matched', false) // unmatched SMS that could correspond to a declined tx
        .gte('received_at', since)
        .not('amount', 'is', null)
        .limit(500),
    ])

    if (!txRes.data || !smsRes.data) return

    const smsList = smsRes.data as InboundSms[]
    const results: SmsMismatchTx[] = []

    for (const tx of txRes.data as MavenTransaction[]) {
      const txTime = new Date(tx.modified_utc || tx.created_utc).getTime()
      const match = smsList.find(s => {
        if (s.amount == null) return false
        const diff = Math.abs(s.amount - tx.amount)
        if (diff > 5) return false
        const smsTime = new Date(s.received_at).getTime()
        return Math.abs(smsTime - txTime) <= windowMs
      })
      if (match) results.push({ ...tx, mismatch_type: 'SMS_MISMATCH', matching_sms: match })
    }
    setSmsMismatches(results)
  }

  // ── C. Row-count sync gaps between projects ───────────────────────────────
  async function fetchSyncGaps() {
    const TABLES = ['api_risk_blacklist', 'crm_clients'] as const

    const primaryCounts = await Promise.all(
      TABLES.map(t =>
        supabase.from(t).select('*', { count: 'exact', head: true }).then(r => r.count ?? 0)
      )
    )

    let secondaryCounts: (number | null)[] = TABLES.map(() => null)
    if (supabaseOld) {
      secondaryCounts = await Promise.all(
        TABLES.map(async t => {
          try {
            const r = await supabaseOld!.from(t).select('*', { count: 'exact', head: true })
            return r.count ?? null
          } catch {
            return null
          }
        })
      )
    }

    const rows: SyncGapRow[] = TABLES.map((t, i) => ({
      table_name: t,
      primary_count: primaryCounts[i],
      secondary_count: secondaryCounts[i],
      gap: secondaryCounts[i] != null ? primaryCounts[i] - secondaryCounts[i]! : null,
    }))
    setSyncGaps(rows)
  }

  useEffect(() => { runDetection() }, [runDetection])

  // Auto-refresh every 60 seconds
  useEffect(() => {
    const id = setInterval(runDetection, 60_000)
    return () => clearInterval(id)
  }, [runDetection])

  const totalIssues = undocumented.length + smsMismatches.length + syncGaps.filter(g => g.gap !== null && g.gap !== 0).length
  const undocAmt = undocumented.reduce((s, t) => s + (t.amount ?? 0), 0)
  const smsMismatchAmt = smsMismatches.reduce((s, t) => s + (t.amount ?? 0), 0)

  const TABS = [
    { key: 'undocumented' as const, label: 'Undocumented', count: undocumented.length,  icon: AlertTriangle, color: 'text-red-400'   },
    { key: 'sms_mismatch' as const, label: 'SMS Mismatch', count: smsMismatches.length, icon: MessageSquare, color: 'text-amber-400' },
    { key: 'sync_gaps'    as const, label: 'Sync Gaps',    count: syncGaps.filter(g => g.gap).length, icon: GitMerge, color: 'text-blue-400' },
  ]

  return (
    <div className="space-y-5">
      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <SummaryCard
          label="Total Issues"
          value={totalIssues}
          sub="last 24 hours"
          icon={<ShieldAlert size={16} />}
          color={totalIssues > 0 ? 'red' : 'green'}
        />
        <SummaryCard
          label="Undocumented Amount"
          value={`${undocAmt.toLocaleString('en-EG')} EGP`}
          sub={`${undocumented.length} transactions`}
          icon={<AlertTriangle size={16} />}
          color="amber"
        />
        <SummaryCard
          label="Last Scan"
          value={lastRun ?? '—'}
          sub="auto-refresh 60s"
          icon={<Clock size={16} />}
          color="blue"
          className="hidden sm:block"
        />
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">Detection Results</h2>
        <button
          onClick={runDetection}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/5 border border-white/10 rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-all disabled:opacity-40"
        >
          <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
          {loading ? 'Scanning…' : 'Run Scan'}
        </button>
      </div>

      {/* Tab selector */}
      <div className="flex gap-1 bg-white/[0.03] border border-white/[0.08] rounded-xl p-1">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium transition-all',
              tab === t.key
                ? 'bg-white/[0.08] text-white shadow-sm'
                : 'text-white/40 hover:text-white/70',
            )}
          >
            <t.icon size={13} className={tab === t.key ? t.color : ''} />
            <span className="hidden sm:inline">{t.label}</span>
            {t.count > 0 && (
              <span className={cn(
                'px-1.5 py-0.5 rounded-full text-[9px] font-bold',
                tab === t.key ? 'bg-white/15 text-white' : 'bg-white/8 text-white/40',
              )}>
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'undocumented' && (
        <MismatchTable
          loading={loading}
          rows={undocumented}
          columns={['TX ID / Ref', 'Status', 'Amount (EGP)', 'Modified', 'Type']}
          empty="No undocumented transactions in last 24h"
          renderRow={(tx: UndocumentedTx) => (
            <tr key={tx.tx_id} className="border-b border-white/[0.05] hover:bg-white/[0.02] transition-colors last:border-0">
              <td className="px-4 py-3">
                <p className="font-mono text-xs text-white/80">{tx.ontarget_ref || '—'}</p>
                <p className="font-mono text-[10px] text-white/30 mt-0.5">{tx.tx_id}</p>
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={tx.status} />
              </td>
              <td className="px-4 py-3 text-sm font-semibold text-white">
                {tx.amount?.toLocaleString('en-EG')}
              </td>
              <td className="px-4 py-3 text-[11px] text-white/40 whitespace-nowrap">
                {timeAgo(tx.modified_utc || tx.created_utc)}
              </td>
              <td className="px-4 py-3">
                <MismatchBadge type="UNDOCUMENTED" />
              </td>
            </tr>
          )}
        />
      )}

      {tab === 'sms_mismatch' && (
        <MismatchTable
          loading={loading}
          rows={smsMismatches}
          columns={['TX ID / Ref', 'TX Amount', 'SMS Amount', 'Time Delta', 'Type']}
          empty="No DECLINED transactions with matching SMS in last 24h"
          renderRow={(tx: SmsMismatchTx) => {
            const txTime = new Date(tx.modified_utc || tx.created_utc).getTime()
            const smsTime = new Date(tx.matching_sms.received_at).getTime()
            const deltaMins = Math.round(Math.abs(txTime - smsTime) / 60000)
            return (
              <tr key={tx.tx_id} className="border-b border-white/[0.05] hover:bg-white/[0.02] transition-colors last:border-0">
                <td className="px-4 py-3">
                  <p className="font-mono text-xs text-white/80">{tx.ontarget_ref || '—'}</p>
                  <p className="font-mono text-[10px] text-white/30 mt-0.5">{tx.tx_id}</p>
                </td>
                <td className="px-4 py-3 text-sm font-semibold text-white">
                  {tx.amount?.toLocaleString('en-EG')} EGP
                </td>
                <td className="px-4 py-3 text-sm font-semibold text-amber-400">
                  {tx.matching_sms.amount?.toLocaleString('en-EG')} EGP
                </td>
                <td className="px-4 py-3 text-[11px] text-white/50">
                  {deltaMins}m apart
                </td>
                <td className="px-4 py-3">
                  <MismatchBadge type="SMS_MISMATCH" />
                </td>
              </tr>
            )
          }}
        />
      )}

      {tab === 'sync_gaps' && (
        <div className="space-y-3">
          {!supabaseOld && (
            <div className="flex items-start gap-3 p-4 bg-blue-500/5 border border-blue-500/20 rounded-xl text-sm">
              <GitMerge size={16} className="text-blue-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-white/80 font-medium">Secondary project not configured</p>
                <p className="text-white/50 text-xs mt-1">
                  Set <code className="bg-white/10 px-1 py-0.5 rounded text-[11px]">NEXT_PUBLIC_SUPABASE_OLD_URL</code> and{' '}
                  <code className="bg-white/10 px-1 py-0.5 rounded text-[11px]">NEXT_PUBLIC_SUPABASE_OLD_ANON_KEY</code> to enable
                  cross-project sync monitoring (old maven-http-worker project).
                </p>
              </div>
            </div>
          )}

          <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-white/[0.08]">
              <p className="text-sm font-medium text-white">Table Row Counts</p>
              <p className="text-[11px] text-white/40 mt-0.5">Primary (iwhjmhazcvctvipoasct) vs Secondary project</p>
            </div>
            <div className="divide-y divide-white/[0.05]">
              {syncGaps.map(row => (
                <SyncGapRow key={row.table_name} row={row} />
              ))}
              {syncGaps.length === 0 && loading && (
                <div className="flex items-center justify-center h-20 text-white/30 text-xs gap-2">
                  <RefreshCw size={12} className="animate-spin" /> Checking…
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Sub-components ────────────────────────────────────────────────────────────

function SummaryCard({
  label, value, sub, icon, color, className,
}: {
  label: string
  value: string | number
  sub: string
  icon: React.ReactNode
  color: 'red' | 'green' | 'amber' | 'blue'
  className?: string
}) {
  const colorMap = {
    red:   'bg-red-500/15 text-red-400',
    green: 'bg-emerald-500/15 text-emerald-400',
    amber: 'bg-amber-500/15 text-amber-400',
    blue:  'bg-blue-500/15 text-blue-400',
  }
  return (
    <div className={cn('bg-white/[0.03] border border-white/[0.08] rounded-xl p-4', className)}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-white/40 font-medium">{label}</span>
        <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center', colorMap[color])}>{icon}</div>
      </div>
      <p className="text-xl font-bold text-white tracking-tight">{value}</p>
      <p className="text-[10px] text-white/30 mt-1">{sub}</p>
    </div>
  )
}

function MismatchTable<T>({
  loading, rows, columns, empty, renderRow,
}: {
  loading: boolean
  rows: T[]
  columns: string[]
  empty: string
  renderRow: (row: T) => React.ReactNode
}) {
  return (
    <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/[0.06]">
              {columns.map(c => (
                <th key={c} className="text-left px-4 py-3 text-xs font-medium text-white/40 whitespace-nowrap">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-10 text-white/25 text-xs">
                  <RefreshCw size={14} className="animate-spin inline mr-2" />Scanning…
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-10 text-white/25 text-xs">
                  <CheckCircle2 size={14} className="inline mr-2 text-emerald-500/50" />{empty}
                </td>
              </tr>
            ) : (
              rows.map(renderRow)
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    PENDING:   'bg-amber-500/15 text-amber-400',
    PAID:      'bg-emerald-500/15 text-emerald-400',
    DECLINED:  'bg-red-500/15 text-red-400',
    EXPIRED:   'bg-white/10 text-white/40',
    CANCELLED: 'bg-white/10 text-white/40',
  }
  return (
    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', styles[status] ?? 'bg-white/10 text-white/50')}>
      {status}
    </span>
  )
}

function MismatchBadge({ type }: { type: keyof typeof MISMATCH_STATUS }) {
  const { label, cls } = MISMATCH_STATUS[type]
  return (
    <span className={cn('text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap', cls)}>
      {label}
    </span>
  )
}

function SyncGapRow({ row }: { row: SyncGapRow }) {
  const hasGap = row.gap !== null && row.gap !== 0
  const notConfigured = row.secondary_count === null

  return (
    <div className="flex items-center justify-between px-4 py-3.5 hover:bg-white/[0.02] transition-colors">
      <div className="flex items-center gap-3">
        <div className={cn('w-2 h-2 rounded-full', hasGap ? 'bg-amber-400' : notConfigured ? 'bg-white/20' : 'bg-emerald-400')} />
        <span className="font-mono text-xs text-white/70">{row.table_name}</span>
      </div>
      <div className="flex items-center gap-6 text-xs">
        <div className="text-right">
          <p className="text-[10px] text-white/30 mb-0.5">Primary</p>
          <p className="font-semibold text-white">{row.primary_count.toLocaleString()}</p>
        </div>
        <ChevronRight size={12} className="text-white/20" />
        <div className="text-right">
          <p className="text-[10px] text-white/30 mb-0.5">Secondary</p>
          <p className={cn('font-semibold', notConfigured ? 'text-white/20' : 'text-white')}>
            {notConfigured ? '—' : row.secondary_count!.toLocaleString()}
          </p>
        </div>
        <div className="text-right min-w-[56px]">
          <p className="text-[10px] text-white/30 mb-0.5">Gap</p>
          {notConfigured ? (
            <p className="text-white/20 text-xs">—</p>
          ) : (
            <p className={cn('font-bold', hasGap ? 'text-amber-400' : 'text-emerald-400')}>
              {hasGap ? `+${row.gap!.toLocaleString()}` : '✓ OK'}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
