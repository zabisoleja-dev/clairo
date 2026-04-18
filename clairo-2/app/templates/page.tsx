'use client'
// app/templates/page.tsx
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import { TEMPLATES } from '@/lib/store'

const CATEGORY_COLORS: Record<string, string> = {
  legal: 'var(--accent-bg)',
  business: 'var(--green-bg)',
  property: 'var(--blue-bg)',
  hr: 'var(--amber-bg)',
  tech: 'var(--red-bg)',
}

export default function TemplatesPage() {
  const router = useRouter()
  const categories = ['business', 'legal', 'hr', 'property', 'tech']

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <div className="topbar">
          <div className="topbar-title">Contract Templates</div>
        </div>
        <div className="page-content">
          <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 24, maxWidth: 600 }}>
            Start from a proven template. Each template is pre-structured and can be fully customized using AI based on your specific requirements.
          </p>

          {categories.map(cat => {
            const catTemplates = TEMPLATES.filter(t => t.category === cat)
            if (!catTemplates.length) return null
            const label = cat.charAt(0).toUpperCase() + cat.slice(1)
            return (
              <div key={cat} style={{ marginBottom: 32 }}>
                <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text3)', marginBottom: 14 }}>
                  {label} Contracts
                </div>
                <div className="template-grid">
                  {catTemplates.map(t => (
                    <div
                      key={t.id}
                      className="template-card"
                      onClick={() => router.push(`/contracts/new?template=${t.id}`)}
                    >
                      <div className="template-icon" style={{ background: CATEGORY_COLORS[t.category] || 'var(--bg4)' }}>
                        {t.icon}
                      </div>
                      <div className="template-name">{t.name}</div>
                      <div className="template-desc">{t.description}</div>
                      <div style={{ marginTop: 12 }}>
                        <span style={{ fontSize: 11, padding: '3px 9px', borderRadius: 20, background: 'var(--green-bg)', color: 'var(--green)', border: '1px solid var(--green-border)' }}>
                          Free
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
