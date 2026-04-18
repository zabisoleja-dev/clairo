'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Sidebar from '@/components/layout/Sidebar'
import { Spinner } from '@/components/ui/StatusBadge'
import { Contract, ContractStatus } from '@/lib/types'
import { getContracts, saveContracts, generateId } from '@/lib/store'

export default function EditContractPage() {
  const params = useParams()
  const id = params.id as string
  const router = useRouter()
  const [contract, setContract] = useState<Contract | null>(null)
  const [form, setForm] = useState<Partial<Contract>>({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const c = getContracts().find(c => c.id === id)
    if (c) { setContract(c); setForm(c) }
  }, [id])

  function handleSave() {
    if (!contract || saving) return
    setSaving(true)
    const updated = getContracts().map(c => c.id === id ? {
      ...c, ...form,
      updatedAt: new Date().toISOString(),
      history: [...c.history, { id: generateId(), event: 'Contract edited', user: 'You', timestamp: new Date().toISOString() }]
    } : c)
    saveContracts(updated)
    router.push(`/contracts/${id}`)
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
          <Link href={`/contracts/${id}`} style={{ color: 'var(--text3)', textDecoration: 'none', fontSize: 13 }}>← Back</Link>
          <div style={{ width: 1, height: 16, background: 'var(--border2)', margin: '0 4px' }} />
          <div className="topbar-title" style={{ fontSize: 14 }}>Edit: {contract.name}</div>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? <><Spinner /> Saving…</> : 'Save Changes'}
          </button>
        </div>

        <div className="page-content">
          <div style={{ maxWidth: 780 }}>
            <div className="card" style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text3)', marginBottom: 16 }}>Contract Info</div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Contract Name</label>
                  <input className="form-input" value={form.name || ''} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Counterparty</label>
                  <input className="form-input" value={form.party || ''} onChange={e => setForm(p => ({ ...p, party: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Party Email</label>
                  <input className="form-input" type="email" value={form.partyEmail || ''} onChange={e => setForm(p => ({ ...p, partyEmail: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Value</label>
                  <input className="form-input" value={form.value || ''} onChange={e => setForm(p => ({ ...p, value: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Start Date</label>
                  <input className="form-input" type="date" value={form.startDate || ''} onChange={e => setForm(p => ({ ...p, startDate: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">End Date</label>
                  <input className="form-input" type="date" value={form.endDate || ''} onChange={e => setForm(p => ({ ...p, endDate: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Owner</label>
                  <input className="form-input" value={form.owner || ''} onChange={e => setForm(p => ({ ...p, owner: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-select" value={form.status || 'draft'} onChange={e => setForm(p => ({ ...p, status: e.target.value as ContractStatus }))}>
                    <option value="draft">Draft</option>
                    <option value="review">In Review</option>
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                    <option value="terminated">Terminated</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Tags (comma-separated)</label>
                <input className="form-input" value={(form.tags || []).join(', ')} onChange={e => setForm(p => ({ ...p, tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Notes</label>
                <textarea className="form-input form-textarea" value={form.notes || ''} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} />
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text3)', marginBottom: 16 }}>Contract Document</div>
              <textarea
                className="form-input form-textarea"
                style={{ minHeight: 500, fontFamily: "'DM Mono', monospace", fontSize: 12, lineHeight: 1.85 }}
                value={form.content || ''}
                onChange={e => setForm(p => ({ ...p, content: e.target.value }))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
