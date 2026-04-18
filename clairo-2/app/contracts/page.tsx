'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import { StatusBadge, TypeBadge } from '@/components/ui/StatusBadge'
import { Contract } from '@/lib/types'
import { getContracts } from '@/lib/store'
import { formatDate } from '@/lib/utils'

const STATUSES = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Draft', value: 'draft' },
  { label: 'In Review', value: 'review' },
  { label: 'Expired', value: 'expired' },
]

export default function ContractsPage() {
  const router = useRouter()
  const [contracts, setContracts] = useState<Contract[]>([])
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => { setContracts(getContracts()) }, [])

  const filtered = contracts.filter(c => {
    const matchStatus = filter === 'all' || c.status === filter
    const q = search.toLowerCase()
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.party.toLowerCase().includes(q) || c.type.toLowerCase().includes(q)
    return matchStatus && matchSearch
  })

  return (
    <div className="app-shell">
      <Sidebar contractCount={contracts.length} />
      <div className="main-area">
        <div className="topbar">
          <div className="topbar-title">All Contracts</div>
          <Link href="/contracts/new" className="btn btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New Contract
          </Link>
        </div>
        <div className="page-content">
          <div className="search-wrap" style={{ marginBottom: 14 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input placeholder="Search by name, party, or type…" value={search} onChange={e => setSearch(e.target.value)} />
            {search && <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: 18, lineHeight: 1 }}>×</button>}
          </div>
          <div className="filter-row" style={{ marginBottom: 18 }}>
            {STATUSES.map(s => (
              <button key={s.value} className={`filter-pill${filter === s.value ? ' active' : ''}`} onClick={() => setFilter(s.value)}>
                {s.label}{s.value !== 'all' && <span style={{ marginLeft: 4, opacity: 0.6 }}>({contracts.filter(c => c.status === s.value).length})</span>}
              </button>
            ))}
          </div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {filtered.length === 0 ? (
              <div style={{ padding: 48, textAlign: 'center', color: 'var(--text3)', fontSize: 13 }}>No contracts found</div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ paddingLeft: 20 }}>Contract</th>
                    <th>Type</th><th>Party</th><th>Value</th><th>Status</th><th>Expires</th><th>Owner</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(c => (
                    <tr key={c.id} onClick={() => router.push(`/contracts/${c.id}`)}>
                      <td style={{ paddingLeft: 20 }}>
                        <div className="cell-primary">{c.name}</div>
                        <div style={{ display: 'flex', gap: 4, marginTop: 4, flexWrap: 'wrap' }}>
                          {c.tags.map(t => <span key={t} className="tag-chip">{t}</span>)}
                        </div>
                      </td>
                      <td><TypeBadge type={c.type} /></td>
                      <td>{c.party}</td>
                      <td className="cell-mono">{c.value}</td>
                      <td><StatusBadge status={c.status} /></td>
                      <td style={{ fontSize: 12, color: 'var(--text3)' }}>{formatDate(c.endDate)}</td>
                      <td style={{ fontSize: 12 }}>{c.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
