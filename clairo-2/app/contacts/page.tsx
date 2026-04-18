'use client'
import { useEffect, useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import { Contact } from '@/lib/types'
import { getContacts, saveContacts, getContracts, generateId } from '@/lib/store'

const BLANK = { name: '', company: '', email: '', phone: '' }

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [allContracts, setAllContracts] = useState<ReturnType<typeof getContracts>>([])
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ ...BLANK })
  const [search, setSearch] = useState('')

  useEffect(() => {
    setContacts(getContacts())
    setAllContracts(getContracts())
  }, [])

  const filtered = contacts.filter(c =>
    !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.company.toLowerCase().includes(search.toLowerCase())
  )

  function saveContact() {
    if (!form.name) return
    const newContact: Contact = { id: generateId(), ...form, contractIds: [], createdAt: new Date().toISOString() }
    const updated = [...contacts, newContact]
    saveContacts(updated)
    setContacts(updated)
    setShowModal(false)
    setForm({ ...BLANK })
  }

  function deleteContact(id: string) {
    const updated = contacts.filter(c => c.id !== id)
    saveContacts(updated)
    setContacts(updated)
  }

  function getContractCount(c: Contact) {
    return allContracts.filter(k => k.party === c.name || k.party === c.company).length
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <div className="topbar">
          <div className="topbar-title">Contacts</div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Contact
          </button>
        </div>
        <div className="page-content">
          <div className="search-wrap" style={{ marginBottom: 20 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input placeholder="Search contacts…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          {filtered.length === 0 && !search ? (
            <div className="empty-state">
              <div className="empty-icon">👤</div>
              <div className="empty-title">No contacts yet</div>
              <div className="empty-sub">Add your clients and counterparties.</div>
              <button className="btn btn-primary" onClick={() => setShowModal(true)}>Add First Contact</button>
            </div>
          ) : (
            <div className="three-col">
              {filtered.map(c => {
                const initials = c.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()
                const count = getContractCount(c)
                return (
                  <div key={c.id} className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                      <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--accent-bg)', border: '1px solid var(--accent-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, color: 'var(--accent2)', flexShrink: 0 }}>{initials}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 1 }}>{c.company}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                      {c.email && <div style={{ fontSize: 12, color: 'var(--accent2)' }}>✉ {c.email}</div>}
                      {c.phone && <div style={{ fontSize: 12, color: 'var(--text2)' }}>☎ {c.phone}</div>}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                      <span style={{ fontSize: 12, color: 'var(--text3)' }}>{count} contract{count !== 1 ? 's' : ''}</span>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteContact(c.id)}>Remove</button>
                    </div>
                  </div>
                )
              })}
              <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', borderStyle: 'dashed', minHeight: 180 }} onClick={() => setShowModal(true)}>
                <div style={{ textAlign: 'center', color: 'var(--text3)' }}>
                  <div style={{ fontSize: 28, marginBottom: 8, opacity: 0.5 }}>+</div>
                  <div style={{ fontSize: 13 }}>Add Contact</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-box modal-box-sm" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Add Contact</div>
              <button className="btn-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Full Name <span className="required">*</span></label>
                <input className="form-input" placeholder="Rahul Kumar" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Company</label>
                <input className="form-input" placeholder="TechVentures Ltd" value={form.company} onChange={e => setForm(p => ({ ...p, company: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" placeholder="name@company.in" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={saveContact} disabled={!form.name}>Save Contact</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
