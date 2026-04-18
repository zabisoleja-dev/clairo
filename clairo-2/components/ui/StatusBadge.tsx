// components/ui/StatusBadge.tsx
import { ContractStatus } from '@/lib/types'
import { statusColor, statusLabel } from '@/lib/utils'

export function StatusBadge({ status }: { status: ContractStatus }) {
  return (
    <span className={`status-badge ${statusColor(status)}`}>
      {statusLabel(status)}
    </span>
  )
}

// components/ui/TypeBadge.tsx
export function TypeBadge({ type }: { type: string }) {
  return <span className="type-badge">{type}</span>
}

// Spinner
export function Spinner({ size = 14 }: { size?: number }) {
  return <span className="spinner" style={{ width: size, height: size }} />
}

// Empty state
export function EmptyState({
  icon, title, sub, action
}: {
  icon?: string
  title: string
  sub?: string
  action?: React.ReactNode
}) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-icon">{icon}</div>}
      <div className="empty-title">{title}</div>
      {sub && <div className="empty-sub">{sub}</div>}
      {action}
    </div>
  )
}
