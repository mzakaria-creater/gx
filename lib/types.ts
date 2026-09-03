export interface MavenTransaction {
  tx_id: string
  ontarget_ref: string
  status: 'PENDING' | 'PAID' | 'DECLINED' | 'EXPIRED' | 'CANCELLED'
  amount: number
  currency?: string
  master_merchant: string
  wallet_number?: string
  customer_ref?: string
  modified_utc: string
  created_utc: string
}

export interface MavenPayoutTransaction {
  tx_id: string
  ontarget_ref: string
  status: 'PENDING' | 'PAID' | 'DECLINED' | 'FAILED'
  amount: number
  currency?: string
  wallet_number?: string
  merchant?: string
  modified_utc: string
  created_utc: string
}

export interface InboundSms {
  id: string
  body: string
  sender?: string
  amount?: number
  wallet_number?: string
  matched: boolean
  matched_tx_id?: string
  received_at: string
}

export interface DepositDecisionLog {
  id: string
  tx_id: string
  decision: string
  reason?: string
  operator?: string
  created_at: string
}

export interface UndocumentedTx extends MavenTransaction {
  mismatch_type: 'UNDOCUMENTED'
}

export interface SmsMismatchTx extends MavenTransaction {
  mismatch_type: 'SMS_MISMATCH'
  matching_sms: InboundSms
}

export interface SyncGapRow {
  table_name: string
  primary_count: number
  secondary_count: number | null
  gap: number | null
}
