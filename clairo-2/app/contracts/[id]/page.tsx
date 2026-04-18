'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Sidebar from '@/components/layout/Sidebar'
import { StatusBadge, TypeBadge, Spinner } from '@/components/ui/StatusBadge'
import { Contract } from '@/lib/types'
import { getContracts, saveContracts, generateId } from '@/lib/store'
import { formatDate, formatDateTime } from '@/lib/utils'

type Tab = 'doc' | 'history' | 'ai'

export default function ContractDetailPage() {
  const params = useParams()
  const id = params.id as string
  const router = useRouter()
  const [contract, setContract] = useState<Contract | null>(null)
  const [tab, setTab] = useState<Tab>('doc')
  const [aiOutput, setAiOutput] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [showDelete, setShowDelete] = useState(false)

  useEffect(() => {
    const found = getContracts().find(c => c.id === id)
    if (found) setContract(found)
  }, [id])

  async function reviewWithAI() {
    if (!contract || aiLoading) return
    setAiLoading(true)
    setAiOutput('')
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'review', content: contract.content, name: contract.name })
      })
      const data = await res.json()
      setAiOutput(data.text || 'Analysis failed.')
    } catch {
      setAiOutput('Could not connect to AI service.')
    } finally {
      setAiLoading(false)
    }
  }

  function updateStatus(status: Contract['status']) {
    if (!contract) return
    const all = getContracts()
    const updated = all.map(c => c.id === id ? {
      ...c, status, updatedAt: new Date().toISOString(),
      history: [...c.history, { id: generateId(), event: `Status changed to ${status}`, user: 'You', timestamp: new Date().toISOString() }]
    } : c)
    saveContracts(updated)
    setContract(prev => prev ? { ...prev, status } : null)
  }

  function deleteContract() {
    saveContracts(getContracts().filter(c => c.id !== id))
    router.push('/contracts')
  }

  if (!contract) return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <div className="page-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <Spinner size={24} />
        </div>
      </div>
    </div>
  )

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <div className="topbar">
          <Link href="/contracts" style={{ color: 'var(--text3)', textDecoration: 'none', fontSize: 13 }}>← Contracts</Link>
          <div style={{ width: 1, height: 16, background: 'var(--border2)', margin: '0 4px' }} />
          <div className="topbar-title" style={{ fontSize: 14 }}>{contract.name}</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {contract.status !== 'active' && (
              <button className="btn btn-ghost btn-sm" onClick={() => updateStatus('active')}>Activate</button>
            )}
            {contract.status !== 'review' && contract.status !== 'active' && (
              <button className="btn btn-ghost btn-sm" onClick={() => updateStatus('review')}>Send for Review</button>
            )}
            <Link href={`/contracts/${id}/edit`} className="btn btn-ghost btn-sm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
              Edit
            </Link>
            <button className="btn btn-danger btn-sm" onClick={() => setShowDelete(true)}>Delete</button>
          </div>
        </div>

        <div className="page-content">
          <div className="card" style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <StatusBadge status={contract.status} />
              <TypeBadge type={contract.type} />
              {contract.tags.map(t => <span key={t} className="tag-chip">{t}</span>)}
            </div>
            <div className="meta-grid">
              <div className="meta-item"><div className="meta-label">Party</div><div className="meta-value">{contract.party}</div></div>
              {contract.partyEmail && <div className="meta-item"><div className="meta-label">Email</div><div className="meta-value" style={{ color: 'var(--accent2)' }}>{contract.partyEmail}</div></div>}
              <div className="meta-item"><div className="meta-label">Value</div><div className="meta-value" style={{ fontFamily: "'DM Mono', monospace" }}>{contract.value}</div></div>
              <div className="meta-item"><div className="meta-label">Start</div><div className="meta-value">{formatDate(contract.startDate)}</div></div>
              <div className="meta-item"><div className="meta-label">End</div><div className="meta-value">{formatDate(contract.endDate)}</div></div>
              <div className="meta-item"><div className="meta-label">Owner</div><div className="meta-value">{contract.owner}</div></div>
            </div>
            {contract.notes && (
              <div style={{ marginTop: 14, padding: '10px 14px', background: 'var(--bg3)', borderRadius: 'var(--r-sm)', fontSize: 13, color: 'var(--text2)', borderLeft: '3px solid var(--accent)' }}>
                {contract.notes}
              </div>
            )}
          </div>

          <div className="tabs" style={{ marginBottom: 16 }}>
            {(['doc', 'history', 'ai'] as Tab[]).map(t => (
              <button key={t} className={`tab${tab === t ? ' active' : ''}`} onClick={() => setTab(t)}>
                {t === 'doc' ? 'Document' : t === 'history' ? 'History' : 'AI Review'}
              </button>
            ))}
          </div>

          {tab === 'doc' && (
            <div className="card"><div className="contract-text">{contract.content}</div></div>
          )}

          {tab === 'history' && (
            <div className="card">
              {contract.history.map(h => (
                <div key={h.id} className="activity-item">
                  <div className="act-dot" style={{ background: 'var(--accent)' }} />
                  <div>
                    <div className="act-text">{h.event}</div>
                    <div className="act-time">{h.user} · {formatDateTime(h.timestamp)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'ai' && (
            <div>
              <div className="ai-pane" style={{ marginBottom: 12 }}>
                <div className="ai-label">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/></svg>
                  AI Contract Analysis
                </div>
                {aiLoading ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text3)', fontSize: 13 }}>
                    <Spinner /> Analyzing contract…
                  </div>
                ) : aiOutput ? (
                  <div className="ai-output">{aiOutput}</div>
                ) : (
                  <div className="ai-placeholder">Click below to get an AI risk analysis — flagging risks, missing clauses, and practical recommendations.</div>
                )}
              </div>
              <button className="btn btn-ghost" onClick={reviewWithAI} disabled={aiLoading}>
                {aiLoading ? <><Spinner /> Analyzing…</> : <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/></svg>
                  Analyze with AI
                </>}
              </button>
            </div>
          )}
        </div>
      </div>

      {showDelete && (
        <div className="modal-backdrop" onClick={() => setShowDelete(false)}>
          <div className="modal-box modal-box-sm" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Delete Contract?</div>
              <button className="btn-close" onClick={() => setShowDelete(false)}>×</button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.6 }}>
                Are you sure you want to delete <strong style={{ color: 'var(--text)' }}>{contract.name}</strong>? This cannot be undone.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setShowDelete(false)}>Cancel</button>
              <button className="btn btn-danger" onClick={deleteContract}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
