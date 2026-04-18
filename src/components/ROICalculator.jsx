// src/components/ROICalculator.jsx
import React, { useState, useMemo, useEffect } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { SALARY_DATA, COUNTRIES, COURSES } from '../data/universities'
import { useUser } from '../context/UserContext'

function Slider({ label, min, max, value, onChange, format }) {
  return (
    <div className="form-group">
      <label style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>{label}</span>
        <span style={{ color: 'var(--accent2)', fontWeight: 600 }}>{format(value)}</span>
      </label>
      <input type="range" min={min} max={max} value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: '100%', accentColor: 'var(--accent)', cursor: 'pointer', marginTop: 4 }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--muted)', marginTop: 3 }}>
        <span>{format(min)}</span><span>{format(max)}</span>
      </div>
    </div>
  )
}

function Metric({ label, value, color }) {
  return (
    <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px' }}>
      <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 6, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 600, color: color || 'var(--text)' }}>{value}</div>
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 16px', fontSize: 13 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>Year {label}</div>
      {payload.map((p, i) => <div key={i} style={{ color: p.color, marginBottom: 2 }}>{p.name}: ₹{p.value}L</div>)}
    </div>
  )
}

export default function ROICalculator() {
  const { profile } = useUser()
  const [country, setCountry]   = useState('USA')
  const [course, setCourse]     = useState('MS CS')
  const [tuition, setTuition]   = useState(50)
  const [loanAmt, setLoanAmt]   = useState(38)
  const [duration, setDuration] = useState(2)

  // Auto-sync from chatbot profile (safe — only runs when profile changes)
  useEffect(() => {
    if (profile.country && COUNTRIES.includes(profile.country)) setCountry(profile.country)
    if (profile.course  && COURSES.includes(profile.course))   setCourse(profile.course)
  }, [profile.country, profile.course])

  const { salaryL, emi, totalR, breakEven, roiScore, chart } = useMemo(() => {
    const sal   = SALARY_DATA[country]?.[course] || 70
    const rate  = 0.105
    const months = 10 * 12
    const principal = loanAmt * 100000
    const monthly = (principal * rate / 12) / (1 - Math.pow(1 + rate / 12, -months))
    const totalRep = monthly * months / 100000

    let be = 0, savings = 0
    for (let y = 1; y <= 15; y++) {
      savings += sal * 0.35
      if (savings >= totalRep + tuition - loanAmt) { be = y; break }
    }

    const score = Math.min(Math.round((sal / (totalRep / 10 + 12)) * 20), 100)
    const chartData = Array.from({ length: 11 }, (_, i) => ({
      year: i,
      'Cumulative Salary': Math.round(sal * i * 10) / 10,
      'Loan Repayment':    Math.round(Math.min((monthly * 12 * i) / 100000, totalRep) * 10) / 10,
    }))

    return { salaryL: sal, emi: Math.round(monthly / 100) * 100, totalR: Math.round(totalRep * 10) / 10, breakEven: be || '>15', roiScore: score, chart: chartData }
  }, [country, course, tuition, loanAmt])

  const roiLabel = roiScore >= 75 ? { text: 'Excellent ROI', color: 'var(--success)' }
    : roiScore >= 55 ? { text: 'Good ROI', color: 'var(--accent2)' }
    : { text: 'Moderate ROI', color: 'var(--gold)' }

  function getInsight() {
    if (roiScore >= 75) return `Strong financial decision. Your degree pays back in ~${breakEven} years.`
    if (roiScore >= 55) return `Decent ROI. Break-even in ${breakEven} years with good placement.`
    return 'Consider a lower loan amount or a higher-ranked university for better returns.'
  }

  return (
    <div className="fade-in">
      <div className="section-head">
        <h2>ROI Calculator</h2>
        <p>Evaluate your study investment with live financial projections.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20 }}>
        <div className="card">
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 20 }}>Your profile</div>

          {profile.country && (
            <div className="tag tag-cyan" style={{ marginBottom: 12 }}>Auto-synced from AI Advisor</div>
          )}

          <div className="form-group">
            <label>Target Country</label>
            <select className="form-control" value={country} onChange={e => setCountry(e.target.value)}>
              {COUNTRIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Course</label>
            <select className="form-control" value={course} onChange={e => setCourse(e.target.value)}>
              {COURSES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <Slider label="Total Cost (tuition + living)" min={15} max={120} value={tuition} onChange={setTuition} format={v => `₹${v}L`} />
          <Slider label="Loan Amount" min={5} max={100} value={loanAmt} onChange={setLoanAmt} format={v => `₹${v}L`} />
          <Slider label="Course Duration" min={1} max={3} value={duration} onChange={setDuration} format={v => `${v} yr`} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Metric label="Expected Salary"    value={`₹${salaryL}L / yr`} color="var(--success)" />
            <Metric label="Monthly EMI"        value={`₹${(emi/1000).toFixed(1)}K`} color="var(--accent2)" />
            <Metric label="Total Repayment"    value={`₹${totalR}L`}  color="var(--gold)" />
            <Metric label="Break-even"         value={`${breakEven} yrs`} />
          </div>

          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '18px 24px' }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%', flexShrink: 0,
              background: `conic-gradient(${roiLabel.color} ${roiScore}%, var(--surface2) 0%)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, color: roiLabel.color }}>{roiScore}</div>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 17, color: roiLabel.color }}>{roiLabel.text}</div>
              <div style={{ fontSize: 13, color: 'var(--muted2)', marginTop: 4, lineHeight: 1.5 }}>{getInsight()}</div>
            </div>
          </div>

          <div className="card" style={{ padding: '20px 20px 12px' }}>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 16, fontWeight: 500 }}>Cumulative salary vs loan repayment (10-year projection)</div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chart}>
                <defs>
                  <linearGradient id="gSalary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3}/><stop offset="100%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="gLoan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3}/><stop offset="100%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="year" tick={{ fill: 'var(--muted)', fontSize: 12 }} />
                <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} tickFormatter={v => `₹${v}L`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, color: 'var(--muted2)' }} />
                <Area type="monotone" dataKey="Cumulative Salary" stroke="#10b981" fill="url(#gSalary)" strokeWidth={2} />
                <Area type="monotone" dataKey="Loan Repayment"   stroke="#f59e0b" fill="url(#gLoan)"   strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
