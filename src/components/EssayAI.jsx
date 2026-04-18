// src/components/EssayAI.jsx
import React, { useState } from 'react'
import { callClaude } from '../hooks/useClaude'

const ESSAY_SYSTEM = `You are an expert SOP (Statement of Purpose) editor for students applying to top universities abroad. You have helped 10,000+ Indian students get into programs at MIT, Stanford, Oxford, and other top institutions.

When given an SOP draft, you:
1. Fix grammar, awkward phrasing, and Indian-English patterns
2. Strengthen the opening hook dramatically
3. Make achievements more specific and quantified
4. Improve the "why this university / program" section
5. Make the conclusion more memorable and forward-looking

Output format:
**IMPROVED VERSION:**
[The polished SOP]

**WHAT WAS CHANGED:**
- [3-5 specific improvements you made, concise bullet points]

**SCORE: X/10** — [one sentence on overall quality and next steps]

Keep the student's authentic voice. Do not make it sound generic.`

const PLACEHOLDER = `I am Priya Sharma, currently pursuing B.Tech in Computer Science from NIT Warangal with a GPA of 8.4. I want to do MS in Computer Science from USA because I am very interested in Machine Learning and AI. During my undergraduate I did internship at a startup where I worked on NLP projects. I also did some projects on Deep Learning. My professors have always praised my work. I believe that MS from USA will help me achieve my career goals and I am very hardworking and dedicated student. Please consider my application.`

export default function EssayAI() {
  const [input, setInput]   = useState('')
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [charCount, setCharCount] = useState(0)

  async function improve() {
    if (!input.trim() || loading) return
    setLoading(true)
    setOutput('')
    try {
      const reply = await callClaude({
        system: ESSAY_SYSTEM,
        messages: [{ role: 'user', content: `Here is my SOP draft. Please improve it:\n\n${input}` }],
        maxTokens: 1500,
      })
      setOutput(reply)
    } catch (e) {
      setOutput('⚠️ API connection failed. Please add your VITE_ANTHROPIC_KEY to .env file.')
    }
    setLoading(false)
  }

  function formatOutput(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--accent2)">$1</strong>')
      .replace(/^- (.+)$/gm, '<li>$1</li>')
      .replace(/(<li>[\s\S]*?<\/li>)/g, '<ul style="padding-left:18px;margin:8px 0">$1</ul>')
      .replace(/\n\n/g, '<br/><br/>')
      .replace(/\n/g, '<br/>')
  }

  return (
    <div className="fade-in">
      <div className="section-head">
        <h2>SOP / Essay AI</h2>
        <p>Paste your Statement of Purpose draft and get an AI-polished version with detailed feedback.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="card" style={{ flex: 1, padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '14px 18px', background: 'var(--surface2)', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--muted2)' }}>Your draft SOP</span>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>{charCount} chars</span>
            </div>
            <textarea
              value={input}
              onChange={e => { setInput(e.target.value); setCharCount(e.target.value.length) }}
              placeholder={PLACEHOLDER}
              style={{
                width: '100%', height: 420, padding: '18px',
                background: 'transparent', border: 'none',
                color: 'var(--text)', fontFamily: 'var(--font-body)',
                fontSize: 14, lineHeight: 1.7, resize: 'none', outline: 'none',
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => { setInput(PLACEHOLDER); setCharCount(PLACEHOLDER.length) }}>
              Try example draft
            </button>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={improve} disabled={loading || !input.trim()}>
              {loading ? 'Improving...' : '✨ Improve with AI'}
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', background: 'var(--surface2)', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--muted2)' }}>AI-improved version</span>
            {output && <span className="tag tag-green">✓ Ready</span>}
          </div>
          <div style={{ height: 468, overflowY: 'auto', padding: '18px' }}>
            {loading && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 16 }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[0, 200, 400].map(d => (
                    <span key={d} style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', animation: `bounce 1.2s infinite ${d}ms` }} />
                  ))}
                </div>
                <div style={{ color: 'var(--muted)', fontSize: 14 }}>Claude is polishing your SOP...</div>
              </div>
            )}
            {!loading && !output && (
              <div style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.8, paddingTop: 20 }}>
                Your improved SOP will appear here.<br/><br/>
                💡 <strong style={{ color: 'var(--muted2)' }}>Tips for best results:</strong>
                <ul style={{ paddingLeft: 18, marginTop: 8 }}>
                  <li>Include your degree, GPA, and target program</li>
                  <li>Mention specific projects or internships</li>
                  <li>Share your career goal clearly</li>
                  <li>Minimum 150 words for best output</li>
                </ul>
              </div>
            )}
            {!loading && output && (
              <div style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--text)' }}
                dangerouslySetInnerHTML={{ __html: formatOutput(output) }} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
