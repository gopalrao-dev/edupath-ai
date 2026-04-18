// src/components/Hero.jsx
import React from 'react'

const STATS = [
  { val: '50K+', label: 'Students guided' },
  { val: '₹1.5Cr', label: 'Max loan amount' },
  { val: '200+', label: 'Universities covered' },
  { val: '10.25%', label: 'Starting rate' },
]

export default function Hero({ onStart }) {
  return (
    <div style={{
      position: 'relative',
      padding: '90px 24px 70px',
      textAlign: 'center',
      overflow: 'hidden',
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: `
          radial-gradient(ellipse 70% 50% at 30% 30%, rgba(59,130,246,0.09) 0%, transparent 60%),
          radial-gradient(ellipse 50% 40% at 70% 70%, rgba(6,182,212,0.07) 0%, transparent 60%)
        `,
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 18px', borderRadius: 99,
          background: 'rgba(59,130,246,0.1)',
          border: '1px solid rgba(59,130,246,0.28)',
          fontSize: 13, color: 'var(--accent2)', marginBottom: 28,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent2)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          Powered by Claude AI · Built for Indian Students
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(36px, 6vw, 66px)',
          lineHeight: 1.1,
          marginBottom: 22,
          maxWidth: 800,
          margin: '0 auto 22px',
        }}>
          Your smartest guide to<br />
          <em style={{ fontStyle: 'italic', color: 'var(--accent2)' }}>studying abroad</em>
        </h1>

        <p style={{
          fontSize: 18, color: 'var(--muted2)',
          maxWidth: 520, margin: '0 auto 44px', lineHeight: 1.7,
        }}>
          Get AI-powered university recommendations, ROI analysis, and instant education loan eligibility — all in one platform.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => onStart('chat')} style={{ fontSize: 16, padding: '14px 32px' }}>
            Start with AI Advisor →
          </button>
          <button className="btn btn-ghost" onClick={() => onStart('loan')} style={{ fontSize: 16, padding: '14px 32px' }}>
            Check Loan Eligibility
          </button>
        </div>

        {/* Stats strip */}
        <div style={{
          display: 'flex', gap: 0, justifyContent: 'center',
          marginTop: 64, flexWrap: 'wrap',
        }}>
          {STATS.map((s, i) => (
            <div key={i} style={{
              padding: '0 36px',
              borderRight: i < STATS.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: 'var(--accent2)' }}>{s.val}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
