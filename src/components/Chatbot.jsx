// src/components/Chatbot.jsx
import React, { useState, useRef, useEffect } from 'react'
import { callClaude, formatAIText } from '../hooks/useClaude'
import { useUser } from '../context/UserContext'

const SYSTEM = `You are EduPath AI, a warm and knowledgeable study-abroad advisor for Indian students.
You specialize in: universities in USA, UK, Canada, Australia, Germany; admission requirements;
salary ranges post-graduation (always in INR); Poonawalla Fincorp education loans (up to ₹1.5Cr,
no collateral up to ₹40L, rates from 10.25%, tenure up to 12 years).
When a student shares their profile: recommend 3 specific universities, share salary expectations,
give ROI verdict, and mention loan options naturally. Use **bold** for numbers. Keep responses under 350 words.`

const QUICK_PROMPTS = [
  { label: 'MS CS in USA 🇺🇸', text: "I'm a 3rd year B.Tech CS student, 8.4 GPA from NIT Warangal. I want MS CS in USA with ₹50L budget." },
  { label: 'MBA in UK 🇬🇧',    text: "2 years work experience, 7.8 GPA from BITS Pilani. Planning MBA in UK." },
  { label: 'MS DS in Canada 🇨🇦', text: "ECE student, 8.1 GPA. Want Data Science MS in Canada. Budget ₹32L." },
  { label: 'Loan options 💰',   text: "What education loans are available from Poonawalla Fincorp? I need ₹40L for USA." },
]

function extractProfile(text, updateProfile) {
  const m = text.toLowerCase()
  if (m.includes('usa') || m.includes('america')) updateProfile({ country: 'USA' })
  else if (m.includes('canada'))                  updateProfile({ country: 'Canada' })
  else if (m.includes('uk'))                      updateProfile({ country: 'UK' })
  else if (m.includes('australia'))               updateProfile({ country: 'Australia' })
  else if (m.includes('germany'))                 updateProfile({ country: 'Germany' })

  if (m.includes('ms cs') || m.includes('computer science')) updateProfile({ course: 'MS CS' })
  else if (m.includes('data science') || m.includes('ms ds')) updateProfile({ course: 'MS DS' })
  else if (m.includes('mba'))                                  updateProfile({ course: 'MBA' })

  const gpaMatch = text.match(/(\d\.\d)/)
  if (gpaMatch) updateProfile({ gpa: gpaMatch[0] })
}

export default function Chatbot() {
  const { updateProfile } = useUser()

  const [messages, setMessages] = useState([{
    role: 'ai',
    html: `Hi! I'm your EduPath AI advisor 👋<br/><br/>
Tell me your <strong>degree, GPA, target country, and course</strong> and I'll give you:<br/>
<ul>
<li>🎓 Top 3 university recommendations with acceptance odds</li>
<li>💰 Expected salary after graduation (in INR)</li>
<li>📈 ROI analysis — is it worth the investment?</li>
<li>🏦 Tailored Poonawalla Fincorp loan offer</li>
</ul>
<br/>Try a quick starter below or type your profile!`,
  }])
  const [input, setInput]   = useState('')
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([])
  const messagesEnd = useRef(null)

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function send(text) {
    const msg = (text || input).trim()
    if (!msg || loading) return
    setInput('')

    extractProfile(msg, updateProfile)

    setMessages(prev => [...prev, { role: 'user', html: msg }])
    const newHistory = [...history, { role: 'user', content: msg }]
    setHistory(newHistory)
    setLoading(true)

    try {
      const reply = await callClaude({ system: SYSTEM, messages: newHistory, maxTokens: 800 })
      setMessages(prev => [...prev, { role: 'ai', html: formatAIText(reply) }])
      setHistory(prev => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages(prev => [...prev, {
        role: 'ai',
        html: '⚠️ Something went wrong. Please try again.',
      }])
    }
    setLoading(false)
  }

  const bubbleBase = {
    padding: '12px 16px',
    fontSize: 14,
    lineHeight: 1.65,
  }
  const aiBubble = {
    ...bubbleBase,
    background: 'var(--surface2)',
    border: '1px solid var(--border)',
    borderRadius: '4px 14px 14px 14px',
  }
  const userBubble = {
    ...bubbleBase,
    background: 'linear-gradient(135deg, var(--accent), #2563eb)',
    color: '#fff',
    borderRadius: '14px 4px 14px 14px',
  }

  return (
    <div className="fade-in">
      <div className="section-head">
        <h2>AI Career Advisor</h2>
        <p>Describe your profile and get personalized university picks, salary outlook, and loan options.</p>
      </div>

      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius)', overflow: 'hidden',
        display: 'flex', flexDirection: 'column', height: 600,
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 22px', background: 'var(--surface2)',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{
            width: 42, height: 42, borderRadius: 12, flexShrink: 0,
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
          }}>🎓</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>EduPath AI Advisor</div>
            <div style={{ fontSize: 12, color: 'var(--muted2)' }}>Powered by Claude · Specialized for Indian students</div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--success)' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--success)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
            Online
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {messages.map((m, i) => (
            <div key={i} style={{
              display: 'flex', gap: 10,
              flexDirection: m.role === 'user' ? 'row-reverse' : 'row',
              maxWidth: '88%',
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
            }}>
              {m.role === 'ai' && (
                <div style={{
                  width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                  background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15,
                }}>🎓</div>
              )}
              <div
                style={m.role === 'ai' ? aiBubble : userBubble}
                dangerouslySetInnerHTML={{ __html: m.html }}
              />
            </div>
          ))}

          {loading && (
            <div style={{ display: 'flex', gap: 10, maxWidth: '88%' }}>
              <div style={{
                width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15,
              }}>🎓</div>
              <div style={{ ...aiBubble, display: 'flex', gap: 5, alignItems: 'center' }}>
                {[0, 200, 400].map(d => (
                  <span key={d} style={{
                    width: 8, height: 8, borderRadius: '50%', background: 'var(--muted)',
                    display: 'inline-block', animation: `bounce 1.2s infinite ${d}ms`,
                  }} />
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEnd} />
        </div>

        {/* Quick prompts */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: '0 22px 14px' }}>
          {QUICK_PROMPTS.map((q, i) => (
            <button key={i} onClick={() => send(q.text)} style={{
              padding: '6px 14px', borderRadius: 99, fontSize: 13,
              background: 'var(--surface2)', border: '1px solid var(--border)',
              color: 'var(--muted2)', cursor: 'pointer', fontFamily: 'var(--font-body)',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)';  e.currentTarget.style.color = 'var(--muted2)' }}
            >{q.label}</button>
          ))}
        </div>

        {/* Input */}
        <div style={{ padding: '14px 22px', borderTop: '1px solid var(--border)', display: 'flex', gap: 10 }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
            placeholder="Tell me your degree, GPA, target country, and budget..."
            rows={1}
            style={{
              flex: 1, padding: '11px 16px', borderRadius: 10,
              background: 'var(--surface2)', border: '1px solid var(--border)',
              color: 'var(--text)', fontFamily: 'var(--font-body)',
              fontSize: 14, outline: 'none', resize: 'none', lineHeight: 1.5,
            }}
          />
          <button onClick={() => send()} disabled={loading || !input.trim()} style={{
            padding: '0 20px', borderRadius: 10, fontSize: 18,
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            border: 'none', color: '#fff',
            cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
            opacity: loading || !input.trim() ? 0.45 : 1,
            transition: 'opacity 0.2s',
          }}>➤</button>
        </div>
      </div>
    </div>
  )
}
