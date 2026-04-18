'use client'
import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import { Spinner } from '@/components/ui/StatusBadge'
import { TEMPLATES, getContracts, saveContracts, generateId } from '@/lib/store'
import { Contract } from '@/lib/types'

function generateFallbackContent(data: Record<string, string>, templateId: string): string {
  const t = TEMPLATES.find(t => t.id === templateId)
  const type = t?.name || 'Agreement'
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
  const p1 = data.party1 || data.client || data.company || data.buyer || data.licensor || 'First Party'
  const p2 = data.party2 || data.provider || data.employee || data.vendor || data.licensee || data.consultant || data.freelancer || 'Second Party'
  return `${type.toUpperCase()}

This ${type} is entered into as of ${data.startDate || today}, between ${p1} ("First Party") and ${p2} ("Second Party").

1. SCOPE
${data.services || data.deliverables || data.purpose || data.scope || 'As agreed between both parties.'}

2. COMPENSATION
${data.fee || data.monthlyFee || data.projectFee || data.salary || 'As agreed.'}

3. TERM
This Agreement commences ${data.startDate || today} and ends ${data.endDate || 'upon completion'}.

4. CONFIDENTIALITY
Both parties agree to maintain confidentiality of all proprietary information.

5. TERMINATION
Either party may terminate with 30 days written notice.

6. GOVERNING LAW
Governed by the laws of India.

________________________          ________________________
${p1}                              ${p2}
Date: _______________              Date: _______________`
}

function NewContractInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const preSelected = searchParams.get('template') || ''

  const [step, setStep] = useState(preSelected ? 2 : 1)
  const [selectedTemplate, setSelectedTemplate] = useState(preSelected)
  const [fields, setFields] = useState<Record<string, string>>({})
  const [extras, setExtras] = useState({ name: '', value: '', owner: '', startDate: '', endDate: '', tags: '', notes: '' })
  const [aiLoading, setAiLoading] = useState(false)
  const [preview, setPreview] = useState('')
  const [saving, setSaving] = useState(false)

  const template = TEMPLATES.find(t => t.id === selectedTemplate)

  async function buildPreview() {
    const combined = { ...fields, ...extras }
    const fallback = generateFallbackContent(combined, selectedTemplate)
    setPreview(fallback)
    setAiLoading(true)
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generate',
          type: template?.name || 'Agreement',
          party1: combined.party1 || combined.client || combined.company || 'First Party',
          party2: combined.party2 || combined.provider || combined.licensee || 'Second Party',
          details: Object.entries(combined).map(([k, v]) => v ? `${k}: ${v}` : '').filter(Boolean).join('\n'),
        })
      })
      const data = await res.json()
      if (data.text) setPreview(data.text)
    } catch { /* keep fallback */ }
    setAiLoading(false)
  }

  function goToStep3() {
    buildPreview()
    setStep(3)
  }

  function saveContract(status: 'draft' | 'active') {
    if (saving) return
    setSaving(true)
    const t = TEMPLATES.find(t => t.id === selectedTemplate) || TEMPLATES[0]
    const combined = { ...fields, ...extras }
    const party = combined.party1 || combined.client || combined.company || combined.buyer || combined.licensor || 'Unknown Party'
    const newContract: Contract = {
      id: generateId(),
      name: extras.name || `${t.name} — ${party}`,
      type: t.type,
      templateId: selectedTemplate,
      party,
      partyEmail: '',
      value: extras.value || '—',
      status,
      startDate: extras.startDate,
      endDate: extras.endDate,
      owner: extras.owner || 'You',
      tags: extras.tags ? extras.tags.split(',').map(s => s.trim()).filter(Boolean) : [],
      content: preview || generateFallbackContent(combined, selectedTemplate),
      notes: extras.notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      history: [{ id: generateId(), event: 'Contract created', user: extras.owner || 'You', timestamp: new Date().toISOString() }]
    }
    saveContracts([newContract, ...getContracts()])
    router.push(`/contracts/${newContract.id}`)
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <div className="topbar">
          <button className="btn btn-ghost btn-sm" onClick={() => step > 1 ? setStep(step - 1) : router.push('/contracts')}>
            ← {step === 1 ? 'Back' : 'Previous'}
          </button>
          <div className="topbar-title">
            {step === 1 ? 'Choose Template' : step === 2 ? 'Contract Details' : 'Review & Save'}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {[1, 2, 3].map(s => (
              <div key={s} style={{ width: s === step ? 24 : 8, height: 8, borderRadius: 4, background: s === step ? 'var(--accent)' : s < step ? 'var(--accent2)' : 'var(--border2)', transition: 'all 0.2s' }} />
            ))}
          </div>
        </div>

        <div className="page-content">
          {step === 1 && (
            <>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 20 }}>
                Pick a template to get started. AI will generate a professional contract based on your inputs.
              </p>
              <div className="template-grid">
                {TEMPLATES.map(t => (
                  <div key={t.id} className={`template-card${selectedTemplate === t.id ? ' selected' : ''}`} onClick={() => setSelectedTemplate(t.id)}>
                    <div className="template-icon" style={{ background: selectedTemplate === t.id ? 'var(--accent-bg)' : 'var(--bg4)' }}>{t.icon}</div>
                    <div className="template-name">{t.name}</div>
                    <div className="template-desc">{t.description}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn btn-primary btn-lg" onClick={() => setStep(2)} disabled={!selectedTemplate}>
                  Next: Fill Details →
                </button>
              </div>
            </>
          )}

          {step === 2 && template && (
            <div style={{ maxWidth: 700 }}>
              <div className="card" style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ fontSize: 24 }}>{template.icon}</div>
                <div>
                  <div style={{ fontWeight: 600 }}>{template.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{template.description}</div>
                </div>
              </div>

              <div className="card" style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text3)', marginBottom: 16 }}>Template Fields</div>
                <div className="form-grid">
                  {template.fields.map(f => (
                    <div key={f.key} className="form-group">
                      <label className="form-label">{f.label}{f.required && <span className="required">*</span>}</label>
                      {f.type === 'select' ? (
                        <select className="form-select" value={fields[f.key] || ''} onChange={e => setFields(p => ({ ...p, [f.key]: e.target.value }))}>
                          <option value="">Select…</option>
                          {(f.options || []).map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                      ) : f.type === 'textarea' ? (
                        <textarea className="form-textarea form-input" placeholder={f.placeholder || ''} value={fields[f.key] || ''} onChange={e => setFields(p => ({ ...p, [f.key]: e.target.value }))} />
                      ) : (
                        <input className="form-input" type={f.type} placeholder={f.placeholder || ''} value={fields[f.key] || ''} onChange={e => setFields(p => ({ ...p, [f.key]: e.target.value }))} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text3)', marginBottom: 16 }}>Repository Details</div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Contract Name</label>
                    <input className="form-input" placeholder="Auto-generated if blank" value={extras.name} onChange={e => setExtras(p => ({ ...p, name: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Contract Value</label>
                    <input className="form-input" placeholder="e.g. ₹50,000" value={extras.value} onChange={e => setExtras(p => ({ ...p, value: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Start Date</label>
                    <input className="form-input" type="date" value={extras.startDate} onChange={e => setExtras(p => ({ ...p, startDate: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">End Date</label>
                    <input className="form-input" type="date" value={extras.endDate} onChange={e => setExtras(p => ({ ...p, endDate: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Owner</label>
                    <input className="form-input" placeholder="Your name" value={extras.owner} onChange={e => setExtras(p => ({ ...p, owner: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Tags (comma-separated)</label>
                    <input className="form-input" placeholder="e.g. web, design" value={extras.tags} onChange={e => setExtras(p => ({ ...p, tags: e.target.value }))} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Notes / Special Instructions</label>
                  <textarea className="form-input form-textarea" placeholder="Payment terms, special clauses…" value={extras.notes} onChange={e => setExtras(p => ({ ...p, notes: e.target.value }))} />
                </div>
              </div>

              <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-primary btn-lg" onClick={goToStep3}>Preview Contract →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ maxWidth: 780 }}>
              <div className="card" style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Contract Preview</div>
                  {aiLoading && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text3)' }}>
                      <Spinner /> AI is refining…
                    </div>
                  )}
                </div>
                <div className="contract-text">{preview || 'Generating…'}</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button className="btn btn-ghost" onClick={() => setStep(2)}>← Edit Details</button>
                <button className="btn btn-ghost btn-lg" onClick={() => saveContract('draft')} disabled={saving || aiLoading}>Save as Draft</button>
                <button className="btn btn-primary btn-lg" onClick={() => saveContract('active')} disabled={saving || aiLoading}>
                  {saving ? <><Spinner /> Saving…</> : 'Save & Activate'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function NewContractPage() {
  return (
    <Suspense fallback={<div className="app-shell"><Sidebar /><div className="main-area"><div className="page-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}><Spinner size={24} /></div></div></div>}>
      <NewContractInner />
    </Suspense>
  )
}
