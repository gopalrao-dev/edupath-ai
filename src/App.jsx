// src/App.jsx
import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Chatbot from './components/Chatbot'
import ROICalculator from './components/ROICalculator'
import LoanEligibility from './components/LoanEligibility'
import AdmissionScore from './components/AdmissionScore'
import EssayAI from './components/EssayAI'
import Dashboard from './components/Dashboard'

// Use a render function — avoids stale context when switching tabs
function PageRenderer({ page }) {
  switch (page) {
    case 'chat':      return <Chatbot />
    case 'roi':       return <ROICalculator />
    case 'loan':      return <LoanEligibility />
    case 'score':     return <AdmissionScore />
    case 'essay':     return <EssayAI />
    case 'dashboard': return <Dashboard />
    default:          return null
  }
}

export default function App() {
  const [page, setPage] = useState('home')

  function showPage(id) {
    setPage(id)
    setTimeout(() => {
      document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  return (
    <>
      <Navbar active={page} onTab={showPage} />

      {page === 'home' && <Hero onStart={showPage} />}

      <main id="main-content" style={{
        maxWidth: 1000,
        margin: '0 auto',
        padding: page === 'home' ? '0 24px 80px' : '40px 24px 80px',
      }}>
        {page !== 'home' && <PageRenderer page={page} />}
      </main>

      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '28px 32px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 12,
        fontSize: 13, color: 'var(--muted)',
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, background: 'linear-gradient(90deg, var(--accent), var(--accent2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          EduPath AI
        </div>
        <div>Built for TenzorX 2026 · Poonawalla Fincorp Challenge · Powered by Claude</div>
        <div style={{ display: 'flex', gap: 16 }}>
          <a href="https://github.com" style={{ color: 'var(--muted)', textDecoration: 'none' }}>GitHub</a>
          <span>·</span>
          <span>© 2026</span>
        </div>
      </footer>
    </>
  )
}
