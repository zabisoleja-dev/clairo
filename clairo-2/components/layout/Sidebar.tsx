'use client'
// components/layout/Sidebar.tsx
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV = [
  {
    label: 'Overview',
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>) },
    ]
  },
  {
    label: 'Contracts',
    items: [
      { href: '/contracts', label: 'All Contracts', badge: true, icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>) },
      { href: '/templates', label: 'Templates', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 10h16M4 14h10M4 18h6"/></svg>) },
      { href: '/contracts/new', label: 'New Contract', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>) },
    ]
  },
  {
    label: 'Tools',
    items: [
      { href: '/ai-draft', label: 'AI Drafting', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/></svg>) },
      { href: '/contacts', label: 'Contacts', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>) },
    ]
  },
]

export default function Sidebar({ contractCount }: { contractCount?: number }) {
  const pathname = usePathname()

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">C</div>
        <div>
          <div className="logo-name">Clairo</div>
          <div className="logo-sub">CLM</div>
        </div>
      </div>

      {NAV.map(section => (
        <div className="nav-section" key={section.label}>
          <div className="nav-group-label">{section.label}</div>
          {section.items.map(item => {
            const active = item.href === '/contracts'
              ? pathname === '/contracts' || pathname.startsWith('/contracts/')
              : pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? 'active' : ''}`}
              >
                {item.icon}
                {item.label}
                {item.badge && contractCount !== undefined && (
                  <span className="nav-badge">{contractCount}</span>
                )}
              </Link>
            )
          })}
        </div>
      ))}

      <div className="sidebar-footer">
        <div className="user-row">
          <div className="user-avatar">SB</div>
          <div>
            <div className="user-name">Your Business</div>
            <div className="user-plan">Free Plan</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
