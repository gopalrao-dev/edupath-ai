// src/components/Dashboard.jsx
import React from 'react'
import { useUser } from '../context/UserContext'
import { computeProfile } from '../utils/computeProfile'

export default function Dashboard() {
  const { profile } = useUser()
  const data = computeProfile(profile)
  const hasData = profile.gpa || profile.country

  return (
    <div className="fade-in">
      <div className="section-head">
        <h2>Your AI Dashboard</h2>
        <p>Live insights based on your profile — chat with the AI Advisor first to populate this.</p>
      </div>

      {!hasData && (
        <div style={{ padding: '32px', textAlign: 'center', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', color: 'var(--muted2)', marginBottom: 20 }}>
          💡 Start by chatting with the <strong style={{ color: 'var(--accent2)' }}>AI Advisor</strong> — your dashboard will auto-populate with your profile data.
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 500, marginBottom: 8 }}>🎯 Admission Strength</div>
          <div style={{ fontSize: 40, fontWeight: 700, color: 'var(--accent2)', fontFamily: 'var(--font-display)' }}>{data.admissionScore}%</div>
          <div style={{ color: 'var(--muted2)', fontSize: 14, marginTop: 6 }}>{data.admissionScore > 75 ? '✅ Strong profile' : data.admissionScore > 60 ? '⚡ Good, with room to improve' : '📋 Needs strengthening'}</div>
        </div>

        <div className="card">
          <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 500, marginBottom: 8 }}>💰 Estimated Loan Eligibility</div>
          <div style={{ fontSize: 40, fontWeight: 700, color: 'var(--success)', fontFamily: 'var(--font-display)' }}>₹{data.loan}L</div>
          <div style={{ color: 'var(--muted2)', fontSize: 14, marginTop: 6 }}>From Poonawalla Fincorp · Use Loan Check for exact offer</div>
        </div>

        <div className="card">
          <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 500, marginBottom: 8 }}>📊 ROI Score</div>
          <div style={{ fontSize: 40, fontWeight: 700, color: 'var(--gold)', fontFamily: 'var(--font-display)' }}>{data.roi}/100</div>
          <div style={{ color: 'var(--muted2)', fontSize: 14, marginTop: 6 }}>{profile.country ? `For ${profile.country}` : 'Select country in AI Advisor'}</div>
        </div>

        <div className="card">
          <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 500, marginBottom: 12 }}>⚡ Smart Advice</div>
          {data.advice.map((a, i) => (
            <div key={i} style={{ fontSize: 14, color: 'var(--muted2)', padding: '7px 0', borderBottom: i < data.advice.length - 1 ? '1px solid var(--border)' : 'none' }}>
              → {a}
            </div>
          ))}
        </div>
      </div>

      {profile.gpa && (
        <div style={{ marginTop: 20, padding: '16px 20px', background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 12, fontSize: 14, color: 'var(--muted2)' }}>
          📋 Profile detected: <strong style={{ color: 'var(--text)' }}>GPA {profile.gpa}</strong>
          {profile.country && <> · <strong style={{ color: 'var(--text)' }}>{profile.country}</strong></>}
          {profile.course && <> · <strong style={{ color: 'var(--text)' }}>{profile.course}</strong></>}
        </div>
      )}
    </div>
  )
}
