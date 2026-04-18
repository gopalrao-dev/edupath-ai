// src/components/AdmissionScore.jsx
import React, { useState, useMemo, useEffect } from 'react'
import { useUser } from '../context/UserContext'

const FACTORS = [
  { key: 'gpa',      label: 'CGPA / Percentage',       max: 25, options: [['Below 6.0',3],['6.0–6.9',10],['7.0–7.9',17],['8.0–8.9',22],['9.0+',25]] },
  { key: 'gre',      label: 'GRE Score',               max: 20, options: [['No GRE',0],['Below 300',6],['300–310',10],['310–320',15],['320+',20]] },
  { key: 'ielts',    label: 'IELTS / TOEFL',           max: 15, options: [['Not taken',0],['IELTS 6.0',5],['IELTS 6.5',9],['IELTS 7.0',12],['IELTS 7.5+',15]] },
  { key: 'exp',      label: 'Work / Research Exp',     max: 15, options: [['None',2],['Internships only',7],['1–2 yrs work',10],['2+ yrs / research',15]] },
  { key: 'projects', label: 'Projects / Publications', max: 10, options: [['None',1],['1–2 projects',5],['3–5 projects',8],['Publications',10]] },
  { key: 'lor',      label: 'Quality of LORs',         max: 10, options: [['Weak',2],['Average',5],['Strong',8],['From top prof',10]] },
  { key: 'sop',      label: 'SOP Strength',            max: 5,  options: [['Not ready',1],['Average',3],['Strong',5]] },
]

function Gauge({ score }) {
  const angle = (score / 100) * 180
  const r = 70, cx = 90, cy = 90
  const toRad = deg => (deg * Math.PI) / 180
  const x1 = cx + r * Math.cos(toRad(-180)), y1 = cy + r * Math.sin(toRad(-180))
  const x2 = cx + r * Math.cos(toRad(angle - 180)), y2 = cy + r * Math.sin(toRad(angle - 180))
  const large = angle > 180 ? 1 : 0
  const color = score >= 75 ? '#10b981' : score >= 50 ? '#06b6d4' : '#f59e0b'

  return (
    <svg width="180" height="100" viewBox="0 0 180 100">
      <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="var(--surface2)" strokeWidth="12" strokeLinecap="round" />
      {score > 0 && (
        <path d={`M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" />
      )}
      <text x={cx} y={cy - 10} textAnchor="middle" fontSize="28" fontWeight="700" fill={color}>{score}</text>
      <text x={cx} y={cy + 8}  textAnchor="middle" fontSize="11" fill="var(--muted)">/ 100</text>
    </svg>
  )
}

export default function AdmissionScore() {
  const { profile } = useUser()
  const [vals, setVals] = useState(() => Object.fromEntries(FACTORS.map(f => [f.key, f.options[0][0]])))

  // Auto-sync GPA from chatbot — only depends on profile.gpa
  useEffect(() => {
    if (!profile.gpa) return
    const g = parseFloat(profile.gpa)
    const gpaVal = g >= 9 ? '9.0+' : g >= 8 ? '8.0–8.9' : g >= 7 ? '7.0–7.9' : '6.0–6.9'
    setVals(v => ({ ...v, gpa: gpaVal }))
  }, [profile.gpa])

  const score = useMemo(() => (
    FACTORS.reduce((acc, f) => {
      const found = f.options.find(o => o[0] === vals[f.key])
      return acc + (found ? found[1] : 0)
    }, 0)
  ), [vals])

  const label = score >= 80 ? 'Excellent — target top 50 universities'
    : score >= 65 ? 'Strong — good fit for top 100–200'
    : score >= 50 ? 'Moderate — focus on top 200–500'
    : 'Building stage — strengthen your profile first'

  const color = score >= 80 ? 'var(--success)' : score >= 65 ? 'var(--accent2)' : score >= 50 ? 'var(--gold)' : 'var(--danger)'

  function getExplanation() {
    const drivers = []
    if (vals.gpa === '9.0+' || vals.gpa === '8.0–8.9') drivers.push('strong GPA')
    if (vals.gre === '320+' || vals.gre === '310–320')  drivers.push('competitive GRE')
    if (vals.exp !== 'None')                             drivers.push('relevant experience')
    if (drivers.length === 0) return 'Score based on current inputs — improve key areas below.'
    return `Score driven by: ${drivers.join(', ')}.`
  }

  function getSuggestions() {
    const tips = []
    if (vals.gre === 'No GRE')          tips.push('Take GRE — adds up to 20 points')
    if (vals.ielts === 'Not taken')      tips.push('Take IELTS (7.0+ recommended)')
    if (vals.projects === 'None')        tips.push('Build 2–3 strong projects on GitHub')
    if (vals.exp === 'None')             tips.push('Do an internship or research project')
    if (vals.lor === 'Weak')             tips.push('Get a strong LOR from a senior professor')
    if (vals.sop !== 'Strong')           tips.push('Improve your SOP — use the Essay AI tab')
    return tips.slice(0, 4)
  }

  return (
    <div className="fade-in">
      <div className="section-head">
        <h2>Admission Probability Score</h2>
        <p>Know your profile strength and which university tier to target.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        <div className="card">
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 20 }}>Rate your profile</div>
          {profile.gpa && <div className="tag tag-cyan" style={{ marginBottom: 16 }}>GPA auto-filled from AI Advisor</div>}
          {FACTORS.map(f => (
            <div key={f.key} className="form-group">
              <label style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{f.label}</span>
                <span style={{ color: 'var(--accent2)' }}>{(f.options.find(o => o[0] === vals[f.key])?.[1] || 0)}/{f.max} pts</span>
              </label>
              <select className="form-control" value={vals[f.key]} onChange={e => setVals(v => ({ ...v, [f.key]: e.target.value }))}>
                {f.options.map(o => <option key={o[0]}>{o[0]}</option>)}
              </select>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ textAlign: 'center', padding: '28px 20px' }}>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 12, fontWeight: 500 }}>Your profile score</div>
            <Gauge score={score} />
            <div style={{ fontWeight: 600, fontSize: 15, color, marginTop: 12 }}>{label}</div>
          </div>

          <div className="card" style={{ fontSize: 13, color: 'var(--muted2)', lineHeight: 1.6 }}>
            💡 {getExplanation()}
          </div>

          <div className="card">
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--muted)', marginBottom: 12 }}>How to improve your score:</div>
            {getSuggestions().length === 0
              ? <div style={{ fontSize: 13, color: 'var(--success)' }}>✅ Great profile! Focus on SOP and LORs now.</div>
              : getSuggestions().map((t, i) => (
                <div key={i} style={{ fontSize: 13, color: 'var(--muted2)', padding: '7px 0', borderBottom: i < getSuggestions().length - 1 ? '1px solid var(--border)' : 'none' }}>
                  → {t}
                </div>
              ))
            }
          </div>

          <div className="card">
            <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 500, marginBottom: 14 }}>University reach tiers</div>
            {[
              { tier: 'Dream',  range: 80, label: 'Top 30 globally',  color: '#10b981' },
              { tier: 'Target', range: 65, label: 'Top 30–150',        color: 'var(--accent2)' },
              { tier: 'Safe',   range: 45, label: 'Top 150–400',       color: 'var(--gold)' },
            ].map(t => (
              <div key={t.tier} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
                borderRadius: 10, marginBottom: 8, transition: 'all 0.3s',
                background: score >= t.range ? `${t.color}14` : 'var(--surface2)',
                border: `1px solid ${score >= t.range ? t.color + '40' : 'var(--border)'}`,
              }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: t.color, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: t.color }}>{t.tier}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{t.label}</div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--muted)' }}>{t.range}+ pts</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
