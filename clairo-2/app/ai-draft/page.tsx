'use client'
// app/ai-draft/page.tsx
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import { Spinner } from '@/components/ui/StatusBadge'
import { TEMPLATES, getContracts, saveContracts, generateId } from '@/lib/store'

export default function AIDraftPage() {
  const router = useRouter()
  const [type, setType] = useState('Service Agreement')
  const [party1, setParty1] = useState('')
  const [party2, setParty2] = useState('')
  const [details, setDetails] = useState('')
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)
  const [improving, setImproving] = useState(false)
  const [improveInstruction, setImproveInstruction] = useState('')

  async function generate() {
    if (loading) return
    setLoading(true)
    setOutput('')
    setSaved(false)
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'generate', type, party1: party1 || 'First Party', party2: party2 || 'Second Party', details })
      })
      const data = await res.json()
      setOutput(data.text || 'Generation failed. Please check your API key.')
    } catch {
      setOutput('Could not connect. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function improve() {
    if (!output || !improveInstruction || improving) return
    setImproving(true)
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'improve', content: output, instruction: improveInstruction })
      })
      const data = await res.json()
      if (data.text) { setOutput(data.text); setImproveInstruction('') }
    } catch {}
    setImproving(false)
  }

  function saveToRepo() {
    const templateId = TEMPLATES.find(t => t.name === type)?.id || 'service'
    const newContract = {
      id: generateId(),
      name: `AI Draft — ${type}`,
      type,
      templateId,
      party: party2 || 'Unknown Party',
      partyEmail: '',
      value: '—',
      status: 'draft' as const,
      startDate: new Date().toISOString().slice(0, 10),
      endDate: '',
      owner: 'You',
      tags: ['ai-generated'],
      content: output,
      notes: `Generated via AI Drafting. Details: ${details}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      history: [{ id: generateId(), event: 'AI-generated draft created', user: 'You', timestamp: new Date().toISOString() }]
    }
    const contracts = getContracts()
    saveContracts([newContract, ...contracts])
    setSaved(true)
    setTimeout(() => router.push(`/contracts/${newContract.id}`), 800)
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <div className="topbar">
          <div className="topbar-title">AI Drafting Assistant</div>
        </div>
        <div className="page-content">
          <div className="two-col" style={{ alignItems: 'start' }}>
            {/* Left: inputs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card">
                <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text3)', marginBottom: 16 }}>
                  Contract Setup
                </div>
                <div className="form-group">
                  <label className="form-label">Contract Type</label>
                  <select className="form-select" value={type} onChange={e => setType(e.target.value)}>
                    {TEMPLATES.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                    <option value="Custom Agreement">Custom Agreement</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Your Name / Company</label>
                  <input className="form-input" placeholder="e.g. Acme Solutions Pvt Ltd" value={party1} onChange={e => setParty1(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Counterparty Name</label>
                  <input className="form-input" placeholder="e.g. TechVentures Ltd" value={party2} onChange={e => setParty2(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Key Details & Special Clauses</label>
                  <textarea
                    className="form-input form-textarea"
                    style={{ minHeight: 130 }}
                    placeholder="Describe the engagement in plain English. Include: scope of work, fee, payment schedule, duration, special requirements, jurisdiction, or any specific clauses you want…"
                    value={details}
                    onChange={e => setDetails(e.target.value)}
                  />
                </div>
                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={generate} disabled={loading}>
                  {loading ? <><Spinner /> Drafting your contract…</> : <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/></svg>
                    Generate with AI
                  </>}
                </button>
              </div>

              {/* Tips */}
              <div className="card" style={{ background: 'var(--accent-bg)', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent2)', marginBottom: 10 }}>
                  Tips for better results
                </div>
                {[
                  'Be specific about deliverables and timelines',
                  'Mention payment terms and milestones',
                  'Specify the jurisdiction (state/country)',
                  'Include any IP ownership requirements',
                  'Mention notice period for termination',
                ].map((tip, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 6, fontSize: 12, color: 'var(--accent3)' }}>
                    <span style={{ opacity: 0.6 }}>→</span>
                    {tip}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: output */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="ai-pane">
                <div className="ai-label">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/></svg>
                  Generated Contract
                </div>
                {loading ? (
                  <div style={{ padding: '48px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, color: 'var(--text3)' }}>
                    <Spinner size={22} />
                    <div style={{ fontSize: 13 }}>Writing your contract…</div>
                  </div>
                ) : output ? (
                  <div className="ai-output" style={{ maxHeight: 480, overflowY: 'auto' }}>{output}</div>
                ) : (
                  <div className="ai-placeholder">
                    Fill in the form and click Generate. The AI will write a complete, professionally structured contract tailored to your requirements.
                  </div>
                )}
              </div>

              {output && !loading && (
                <>
                  {/* Improve */}
                  <div className="card">
                    <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text2)', marginBottom: 10 }}>Refine with AI</div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input
                        className="form-input"
                        placeholder="e.g. Add a penalty clause for late payment…"
                        value={improveInstruction}
                        onChange={e => setImproveInstruction(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && improve()}
                        style={{ flex: 1 }}
                      />
                      <button className="btn btn-ghost" onClick={improve} disabled={improving || !improveInstruction}>
                        {improving ? <Spinner /> : 'Apply'}
                      </button>
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button
                      className="btn btn-ghost"
                      style={{ flex: 1, justifyContent: 'center' }}
                      onClick={() => {
                        navigator.clipboard.writeText(output)
                      }}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                      Copy
                    </button>
                    <button
                      className="btn btn-primary"
                      style={{ flex: 1, justifyContent: 'center' }}
                      onClick={saveToRepo}
                      disabled={saved}
                    >
                      {saved ? '✓ Saved!' : <>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17,21 17,13 7,13 7,21"/><polyline points="7,3 7,8 15,8"/></svg>
                        Save to Repository
                      </>}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
