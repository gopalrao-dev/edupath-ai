// src/components/Navbar.jsx
import React from 'react'

const TABS = [
  { id: 'chat',    icon: '🤖', label: 'AI Advisor'      },
  { id: 'roi',     icon: '📊', label: 'ROI Calculator'  },
  { id: 'loan',    icon: '💰', label: 'Loan Check'       },
  { id: 'score',   icon: '🎯', label: 'Admission Score' },
  { id: 'essay',   icon: '✍️', label: 'Essay AI'        },
]

export default function Navbar({ active, onTab }) {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 32px',
      background: 'rgba(8,16,31,0.88)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 22,
        background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        cursor: 'pointer',
      }} onClick={() => onTab('chat')}>
        EduPath AI
      </div>

      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => onTab(t.id)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              border: active === t.id ? '1px solid var(--border)' : '1px solid transparent',
              background: active === t.id ? 'var(--surface2)' : 'transparent',
              color: active === t.id ? 'var(--text)' : 'var(--muted)',
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            <span>{t.icon}</span>
            <span style={{ display: window.innerWidth < 600 ? 'none' : 'inline' }}>{t.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
