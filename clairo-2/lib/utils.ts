// lib/utils.ts
import { ContractStatus } from './types'

export function daysUntilExpiry(dateStr: string): number {
  if (!dateStr || dateStr === '—') return 9999
  const end = new Date(dateStr)
  const now = new Date()
  return Math.floor((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
}

export function formatDate(dateStr: string): string {
  if (!dateStr || dateStr === '—') return '—'
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric'
    })
  } catch {
    return dateStr
  }
}

export function formatDateTime(dateStr: string): string {
  if (!dateStr) return ''
  try {
    return new Date(dateStr).toLocaleString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    })
  } catch {
    return dateStr
  }
}

export function statusColor(status: ContractStatus): string {
  const map: Record<ContractStatus, string> = {
    active: 'status-active',
    draft: 'status-draft',
    review: 'status-review',
    expired: 'status-expired',
    terminated: 'status-expired',
  }
  return map[status] || 'status-draft'
}

export function statusLabel(status: ContractStatus): string {
  const map: Record<ContractStatus, string> = {
    active: 'Active',
    draft: 'Draft',
    review: 'In Review',
    expired: 'Expired',
    terminated: 'Terminated',
  }
  return map[status] || status
}

export function expiryUrgency(days: number): 'critical' | 'warning' | 'ok' | 'expired' {
  if (days < 0) return 'expired'
  if (days <= 30) return 'critical'
  if (days <= 60) return 'warning'
  return 'ok'
}

export function clsx(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
