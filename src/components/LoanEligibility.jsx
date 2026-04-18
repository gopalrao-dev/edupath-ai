// src/components/LoanEligibility.jsx
import React, { useState, useEffect, useRef } from 'react'
import { calculateEligibility } from '../data/eligibilityEngine'
import { useUser } from '../context/UserContext'

const STEPS = ['Profile', 'Education', 'Finance', 'Your Offer']

function StepBar({ current }) {
  return (
    <div style={{ display: 'flex', marginBottom: 36 }}>
      {STEPS.map((s, i) => (
        <React.Fragment key={i}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%', fontSize: 13, fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: i < current ? 'var(--accent)' : i === current ? 'rgba(59,130,246,0.15)' : 'var(--surface2)',
              border: `2px solid ${i <= current ? 'var(--accent)' : 'var(--border)'}`,
              color: i < current ? '#fff' : i === current ? 'var(--accent)' : 'var(--muted)',
              zIndex: 1, transition: 'all 0.3s',
            }}>{i < current ? '✓' : i + 1}</div>
            <div style={{ fontSize: 11, marginTop: 6, color: i === current ? 'var(--accent)' : 'var(--muted)' }}>{s}</div>
          </div>
          {i < STEPS.length - 1 && (
            <div style={{ flex: 1, height: 2, marginTop: 16, alignSelf: 'flex-start', background: i < current ? 'var(--accent)' : 'var(--border)', transition: 'background 0.3s' }} />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

const SELECT = ({ label, value, onChange, options }) => (
  <div className="form-group">
    <label>{label}</label>
    <select className="form-control" value={value} onChange={e => onChange(e.target.value)}>
      {options.map(o => <option key={o}>{o}</option>)}
    </select>
  </div>
)

const DEFAULT_FORM = {
  name: '', age: '23',
  degree: 'B.Tech / B.E.', gpa: '8.0–8.9',
  country: 'USA', course: 'MS CS',
  universityTier: 'Top 50–200', offerStatus: 'Applied, awaiting result',
  loanAmountL: '40', coApplicant: 'Salaried parent / guardian',
  familyIncome: '₹10L–₹20L/yr', collateral: 'No collateral',
}

export default function LoanEligibility() {
  const { profile } = useUser()
  const [step, setStep]   = useState(0)
  const [result, setResult] = useState(null)
  const [form, setForm]   = useState(DEFAULT_FORM)
  // Prevent double-sync on mount
  const synced = useRef(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  // Sync profile from chatbot — runs only once when profile first arrives
  useEffect(() => {
    if (synced.current) return
    let changed = false

    if (profile.country && ['USA','Canada','UK','Australia','Germany'].includes(profile.country)) {
      setForm(f => ({ ...f, country: profile.country }))
      changed = true
    }
    if (profile.gpa) {
      const g = parseFloat(profile.gpa)
      const gpaVal = g >= 9 ? '9.0+' : g >= 8 ? '8.0–8.9' : g >= 7 ? '7.0–7.9' : '6.0–6.9'
      const loanVal = g >= 8.5 ? '50' : g >= 7.5 ? '40' : '30'
      setForm(f => ({ ...f, gpa: gpaVal, loanAmountL: loanVal }))
      changed = true
    }

    if (changed) synced.current = true
  }, [profile.country, profile.gpa])

  function submit() {
    const r = calculateEligibility(form)
    setResult(r)
    setStep(3)
  }
  function restart() { setStep(0); setResult(null); synced.current = false }

  return (
    <div className="fade-in">
      <div className="section-head">
        <h2>Loan Eligibility Check</h2>
        <p>Get your personalized Poonawalla Fincorp education loan offer in under 2 minutes.</p>
      </div>

      <div className="card">
        <StepBar current={step} />

        {/* Step 0 */}
        {step === 0 && (
          <div className="fade-in">
            <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>Personal details</div>
            {profile.gpa && <div className="tag tag-cyan" style={{ marginBottom: 16 }}>Auto-filled from AI Advisor</div>}
            <div className="input-grid-2">
              <div className="form-group">
                <label>Full Name</label>
                <input className="form-control" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Priya Sharma" />
              </div>
              <SELECT label="Age" value={form.age} onChange={v => set('age', v)} options={['19','20','21','22','23','24','25','26','27','28+']} />
              <SELECT label="Current Degree" value={form.degree} onChange={v => set('degree', v)} options={['B.Tech / B.E.','B.Sc','BCA','B.Com / BBA','Other undergrad']} />
              <SELECT label="CGPA / Percentage" value={form.gpa} onChange={v => set('gpa', v)} options={['Below 6.0','6.0–6.9','7.0–7.9','8.0–8.9','9.0+']} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
              <button className="btn btn-primary" onClick={() => setStep(1)}>Next →</button>
            </div>
          </div>
        )}

        {/* Step 1 */}
        {step === 1 && (
          <div className="fade-in">
            <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>Target program</div>
            <div className="input-grid-2">
              <SELECT label="Target Country" value={form.country} onChange={v => set('country', v)} options={['USA','UK','Canada','Australia','Germany','Other']} />
              <SELECT label="Target Course" value={form.course} onChange={v => set('course', v)} options={['MS CS','MS Data Science','MBA','MS EE','MS Finance','Other']} />
              <SELECT label="University Tier (target)" value={form.universityTier} onChange={v => set('universityTier', v)} options={['Top 50 globally','Top 50–200','Top 200–500','Not ranked / other']} />
              <SELECT label="Admission Status" value={form.offerStatus} onChange={v => set('offerStatus', v)} options={['Confirmed offer letter','Conditional offer','Applied, awaiting result','Not yet applied']} />
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 12 }}>
              <button className="btn btn-ghost" onClick={() => setStep(0)}>← Back</button>
              <button className="btn btn-primary" onClick={() => setStep(2)}>Next →</button>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="fade-in">
            <div style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>Financial details</div>
            <div className="input-grid-2">
              <SELECT label="Loan Amount Needed (₹L)" value={form.loanAmountL} onChange={v => set('loanAmountL', v)} options={['10','20','30','40','50','60','75','100','120','150']} />
              <SELECT label="Co-applicant" value={form.coApplicant} onChange={v => set('coApplicant', v)} options={['Salaried parent / guardian','Self-employed parent','Spouse (employed)','No co-applicant']} />
              <SELECT label="Family Annual Income" value={form.familyIncome} onChange={v => set('familyIncome', v)} options={['Below ₹3L/yr','₹3L–₹6L/yr','₹6L–₹10L/yr','₹10L–₹20L/yr','Above ₹20L/yr']} />
              <SELECT label="Collateral Available?" value={form.collateral} onChange={v => set('collateral', v)} options={['Property (residential)','FD / securities','No collateral']} />
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 12 }}>
              <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary" onClick={submit}>Check Eligibility →</button>
            </div>
          </div>
        )}

        {/* Step 3 — Result */}
        {step === 3 && result && (
          <div className="fade-in" style={{ textAlign: 'center' }}>
            <div style={{ display: 'inline-block', padding: '7px 22px', borderRadius: 99, background: `${result.color}18`, color: result.color, border: `1px solid ${result.color}44`, fontSize: 14, fontWeight: 600, marginBottom: 16 }}>{result.status}</div>
            {form.name && <p style={{ color: 'var(--muted2)', fontSize: 14, marginBottom: 8 }}>Personalised offer for {form.name}</p>}
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 56, lineHeight: 1, marginBottom: 6, color: result.color }}>₹{result.maxLoan}L</div>
            <p style={{ color: 'var(--muted2)', fontSize: 14, marginBottom: 28 }}>Maximum education loan from Poonawalla Fincorp</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 24 }}>
              {[
                { label: 'Interest Rate', val: result.rate, color: 'var(--accent2)' },
                { label: 'Max Tenure',    val: result.tenure, color: 'var(--text)' },
                { label: 'Est. EMI / mo', val: `₹${result.emi.toLocaleString('en-IN')}`, color: 'var(--gold)' },
              ].map((d, i) => (
                <div key={i} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 12px' }}>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6 }}>{d.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: d.color }}>{d.val}</div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'left', marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 12, fontWeight: 500 }}>Profile score breakdown ({result.score}/{result.maxScore})</div>
              {result.breakdown.map((b, i) => (
                <div key={i} style={{ marginBottom: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                    <span style={{ color: 'var(--muted2)' }}>{b.label}</span>
                    <span style={{ color: 'var(--text)', fontWeight: 500 }}>{b.points}/{b.max}</span>
                  </div>
                  <div style={{ height: 5, background: 'var(--surface2)', borderRadius: 99, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${(b.points / b.max) * 100}%`, background: 'linear-gradient(90deg, var(--accent), var(--accent2))', borderRadius: 99, transition: 'width 0.6s ease' }} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ padding: '14px 18px', background: 'var(--surface2)', borderRadius: 10, border: '1px solid var(--border)', fontSize: 13, color: 'var(--muted2)', lineHeight: 1.6, textAlign: 'left', marginBottom: 20 }}>
              💡 {result.verdict}
            </div>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 6 }}>📋 Documents needed:</div>
            <div style={{ fontSize: 13, color: 'var(--muted2)', lineHeight: 1.8, marginBottom: 24 }}>
              Admission letter · Academic transcripts · Co-applicant income proof · 6-month bank statement · ID & address proof
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button className="btn btn-ghost" onClick={restart}>Start over</button>
              <button className="btn btn-primary">Apply Now →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
