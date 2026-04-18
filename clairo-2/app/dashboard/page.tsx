'use client'
// app/dashboard/page.tsx
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Sidebar from '@/components/layout/Sidebar'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { Contract } from '@/lib/types'
import { getContracts } from '@/lib/store'
import { formatDate, daysUntilExpiry, expiryUrgency } from '@/lib/utils'

export default function DashboardPage() {
  const [contracts, setContracts] = useState<Contract[]>([])

  useEffect(() => {
    setContracts(getContracts())
  }, [])

  const active = contracts.filter(c => c.status === 'active')
  const drafts = contracts.filter(c => c.status === 'draft')
  const reviews = contracts.filter(c => c.status === 'review')
  const expiring = active.filter(c => {
    const d = daysUntilExpiry(c.endDate)
    return d >= 0 && d <= 90
  }).sort((a, b) => daysUntilExpiry(a.endDate) - daysUntilExpiry(b.endDate))

  const recentActivity = [
    ...contracts.flatMap(c => c.history.map(h => ({ ...h, contractName: c.name, contractId: c.id })))
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 6)

  return (
    <div className="app-shell">
      <Sidebar contractCount={contracts.length} />
      <div className="main-area">
        <div className="topbar">
          <div className="topbar-title">Dashboard</div>
          <Link href="/contracts/new" className="btn btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New Contract
          </Link>
        </div>

        <div className="page-content">
          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-label">Active Contracts</div>
              <div className="stat-value" style={{ color: 'var(--green)' }}>{active.length}</div>
              <div className="stat-sub stat-up">↑ Running smoothly</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Pending Drafts</div>
              <div className="stat-value" style={{ color: 'var(--amber)' }}>{drafts.length}</div>
              <div className="stat-sub stat-warn">{drafts.length > 0 ? 'Needs your attention' : 'All clear'}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">In Review</div>
              <div className="stat-value" style={{ color: 'var(--blue)' }}>{reviews.length}</div>
              <div className="stat-sub">Awaiting signatures</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Expiring ≤90d</div>
              <div className="stat-value" style={{ color: expiring.length > 0 ? 'var(--red)' : 'var(--text)' }}>{expiring.length}</div>
              <div className={`stat-sub ${expiring.length > 0 ? 'stat-danger' : ''}`}>
                {expiring.length > 0 ? 'Action needed' : 'Nothing urgent'}
              </div>
            </div>
          </div>

          <div className="two-col" style={{ alignItems: 'start' }}>
            {/* Recent contracts */}
            <div className="card" style={{ padding: 0 }}>
              <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Recent Contracts</div>
                <Link href="/contracts" className="btn btn-ghost btn-sm">View all</Link>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ paddingLeft: 18 }}>Name</th>
                    <th>Status</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {contracts.slice(0, 6).map(c => (
                    <tr key={c.id} onClick={() => window.location.href = `/contracts/${c.id}`}>
                      <td style={{ paddingLeft: 18 }}>
                        <div className="cell-primary" style={{ fontSize: 13 }}>{c.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{c.party}</div>
                      </td>
                      <td><StatusBadge status={c.status} /></td>
                      <td className="cell-mono">{c.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Expiring soon */}
              <div className="card">
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Expiring Soon</div>
                {expiring.length === 0 ? (
                  <div style={{ color: 'var(--text3)', fontSize: 13 }}>No contracts expiring in 90 days.</div>
                ) : expiring.map(c => {
                  const days = daysUntilExpiry(c.endDate)
                  const urgency = expiryUrgency(days)
                  const color = urgency === 'critical' ? 'var(--red)' : urgency === 'warning' ? 'var(--amber)' : 'var(--text3)'
                  return (
                    <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
                      onClick={() => window.location.href = `/contracts/${c.id}`}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{c.party} · Ends {formatDate(c.endDate)}</div>
                      </div>
                      <div style={{ background: 'var(--bg4)', color, border: `1px solid ${color}`, borderRadius: 20, padding: '3px 9px', fontSize: 11, fontFamily: "'DM Mono', monospace", flexShrink: 0 }}>
                        {days}d
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Recent activity */}
              <div className="card">
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Recent Activity</div>
                {recentActivity.map((a, i) => (
                  <div key={i} className="activity-item">
                    <div className="act-dot" style={{ background: 'var(--accent)' }} />
                    <div>
                      <div className="act-text">{a.event} — <span style={{ color: 'var(--text3)' }}>{a.contractName}</span></div>
                      <div className="act-time">{a.user} · {formatDate(a.timestamp)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
