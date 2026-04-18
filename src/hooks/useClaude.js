// src/hooks/useClaude.js
// Works WITHOUT an API key using smart mock responses.
// If VITE_ANTHROPIC_KEY is set in .env, uses real Claude automatically.

export function formatAIText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h4 style="margin:10px 0 6px;color:var(--accent2)">$1</h4>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>)/g, '<ul style="padding-left:18px;margin:8px 0">$1</ul>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/\n/g, '<br/>')
}

function detectIntent(msg) {
  const m = msg.toLowerCase()
  if (m.includes('loan') || m.includes('fund') || m.includes('financ'))             return 'loan'
  if (m.includes('canada'))                                                           return 'canada'
  if (m.includes('uk') || m.includes('united kingdom') || m.includes('britain'))    return 'uk'
  if (m.includes('australia'))                                                        return 'australia'
  if (m.includes('germany'))                                                          return 'germany'
  if (m.includes('mba'))                                                              return 'mba'
  if (m.includes('data science') || m.includes('ms ds'))                             return 'ds'
  if (m.includes('visa') || m.includes('f1'))                                        return 'visa'
  if (m.includes('gre') || m.includes('ielts') || m.includes('toefl'))              return 'exam'
  if (m.includes('sop') || m.includes('essay') || m.includes('statement'))          return 'sop'
  if (m.includes('scholarship'))                                                      return 'scholarship'
  if (m.includes('usa') || m.includes('us ') || m.includes('america') ||
      m.includes('ms cs') || m.includes('computer science'))                         return 'usa_cs'
  return 'general'
}

function extractGPA(msg) {
  const m1 = msg.match(/(\d+\.?\d*)\s*(gpa|cgpa|%|percent)/i)
  const m2 = msg.match(/gpa\s*[:\-]?\s*(\d+\.?\d*)/i)
  const match = m1 || m2
  return match ? parseFloat(match[1]) : null
}

const RESPONSES = {
  usa_cs: (gpa) => `Great choice! MS CS in the USA is one of the highest-ROI decisions an Indian student can make.

**🎓 Top 3 University Recommendations:**

- **Carnegie Mellon University** (QS #52) — Best CS program globally. Acceptance ~12%. Strong placements at Google, Meta, Microsoft. Starting salary: **$115K (₹96L/yr)**

- **UC San Diego** (QS #110) — Excellent research + industry balance. Acceptance ~28%. Strong for ML/AI. Starting salary: **$105K (₹88L/yr)**

- **Northeastern University** (QS ~350) — Best co-op program (paid internships mid-course). Acceptance ~42%. Starting salary: **$95K (₹79L/yr)**

**💰 Financial Picture:**
- Total cost (tuition + living, 2 years): ~₹48–55L
- Poonawalla Fincorp covers up to ₹40L without collateral at **10.25%**
- Break-even: **2.5–3 years** after graduation

${gpa && gpa >= 8.0 ? '✅ Your GPA is strong — you are competitive for all three universities above.' : gpa && gpa < 7.5 ? '💡 Tip: Focus on the 2nd and 3rd options — more realistic targets for your GPA.' : ''}

Want to check your **loan eligibility**? Switch to the Loan Check tab! 🏦`,

  canada: () => `Canada is excellent — especially for Post-Graduate Work Permit (PGWP) and PR pathway!

**🎓 Top 3 Universities for Canada:**

- **University of Toronto** (QS #21) — Canada's best. Acceptance ~40%. Strong Toronto tech ecosystem. Salary: **CAD 85K (₹52L/yr)**

- **University of Waterloo** (QS ~112) — World-famous co-op program. Pipelines to Google, Shopify. Acceptance ~50%. Salary: **CAD 80K (₹49L/yr)**

- **McGill University** (QS #46) — Prestigious and affordable. Acceptance ~38%. Salary: **CAD 75K (₹46L/yr)**

**🛂 Canada Advantage:**
- **PGWP**: 3-year open work permit after graduation
- **PR pathway** via Express Entry — Canadian degree holders get bonus points
- Lower total cost: **₹25–35L** vs ₹50L+ for USA

**💰 Poonawalla Fincorp:** Up to ₹35L at **10.25%** covers most of your Canada MS cost!`,

  uk: () => `The UK is perfect for a **1-year MS** — faster and cheaper than USA.

**🎓 Top 3 UK Universities:**

- **Imperial College London** (QS #8) — Best for CS & Engineering. Acceptance ~14%. Salary: **£45K (₹48L/yr)**

- **University of Edinburgh** (QS #27) — Strong for AI/ML research. Acceptance ~30%. Salary: **£38K (₹40L/yr)**

- **University of Manchester** (QS #34) — Great industry links. Acceptance ~38%. Salary: **£35K (₹37L/yr)**

**⚡ UK Advantage:**
- 1-year programs = **half the cost** of a US 2-year MS
- **Graduate Route Visa**: 2 years to work in UK after graduation
- Total cost: ~₹35–48L for the full year

**🏦 Poonawalla Fincorp:** ₹40L with no collateral at 10.25% covers a full UK MS.`,

  australia: () => `Australia is underrated — great lifestyle, solid salaries, strong PR pathway!

**🎓 Top 3 Australian Universities:**

- **University of Melbourne** (QS #33) — Most prestigious. Acceptance ~42%. Salary: **AUD 80K (₹44L/yr)**

- **UNSW Sydney** (QS #45) — Top for CS & Engineering. Acceptance ~47%. Salary: **AUD 78K (₹43L/yr)**

- **Monash University** (QS ~57) — Great value, strong placement. Acceptance ~55%. Salary: **AUD 72K (₹40L/yr)**

**🦘 Australia Advantage:**
- **485 Visa**: 2–4 years post-study work rights
- Strong PR pathway via skilled migration
- Total cost: ₹38–50L for 2 years

**💰 Poonawalla Fincorp** covers up to ₹40L — minimal top-up needed from savings.`,

  germany: () => `Germany is the **best-kept secret** — world-class education at near-zero tuition!

**🎓 Top German Universities (mostly FREE):**

- **TU Munich** (QS #37) — Germany's MIT. Tuition: **~€260/semester (₹24K only!)**. Salary: **€55K (₹50L/yr)**

- **RWTH Aachen** (QS ~100) — Best for Engineering. Near-zero tuition. Salary: **€50K (₹46L/yr)**

- **KIT Karlsruhe** (QS #119) — Top CS research. Almost free. Salary: **€48K (₹44L/yr)**

**💡 The Germany Math:**
- Tuition for 2 years: ~₹50K total
- Living costs: ~₹12–15L for 2 years
- **Total spend: ₹13–16L** vs ₹50L+ for USA

**⚠️ Note:** Most programs are in German. English-taught programs exist but are competitive.`,

  mba: () => `MBA abroad is a big investment — let me help you evaluate it properly.

**🎓 Top MBA Recommendations:**

- **London Business School** (UK, QS #1 MBA) — 15–18 months. Acceptance ~20%. Salary: **£85K (₹90L/yr)**

- **Rotman, University of Toronto** (Canada) — Strong for finance & consulting. Acceptance ~35%. Salary: **CAD 90K (₹55L/yr)**

- **Melbourne Business School** (Australia) — Great Asia-Pacific network. Acceptance ~40%. Salary: **AUD 95K (₹52L/yr)**

**📋 MBA Requirements:**
- Work experience: Minimum **2 years** (3–5 ideal)
- GMAT: **650+** for good programs, 700+ for top
- IELTS: 7.0+

**💰 Poonawalla Fincorp for MBA:** Up to ₹1.5Cr for top-ranked programs. Moratorium covers your full course duration.`,

  ds: () => `Data Science is one of the **hottest MS programs** — excellent placement rates globally!

**🎓 Best MS Data Science Programs:**

- **Carnegie Mellon MSML** (USA) — Gold standard. Acceptance ~8%. Salary: **$120K (₹100L/yr)**

- **University of Toronto MScAC** (Canada) — 16-month industry program with internship. Salary: **CAD 90K (₹55L/yr)**

- **University of Edinburgh MSc DS** (UK, 1 year) — Strong research. Salary: **£42K (₹44L/yr)**

**Skills that strengthen your application:**
- Python, SQL, PyTorch / TensorFlow (essential)
- Kaggle competitions — top 10% is great SOP material
- Published research or a strong project portfolio`,

  loan: () => `Here's a complete breakdown of **Poonawalla Fincorp Education Loans**:

**🏦 Key Features:**
- **Max Amount:** ₹1.5 Crore
- **No Collateral** up to ₹40L
- **Interest Rate:** From **10.25%** p.a.
- **Tenure:** Up to 12 years
- **Moratorium:** Course duration + 6 months (no EMI while studying!)

**✅ What's Covered:**
- Tuition fees · Living expenses · Travel · Study materials

**📋 Documents Needed:**
- Admission letter · Academic transcripts · Co-applicant income proof · 6-month bank statements · ID & address proof

**⚡ Use the Loan Check tab** to get your personalized offer in 2 minutes!`,

  visa: () => `Visa guidance by country:

**🇺🇸 USA — F1 Student Visa:**
- Apply after I-20 from university
- Show financial proof (1st year costs)
- Approval rate for Indian students: ~85%
- Timeline: Apply 3–4 months before start

**🇨🇦 Canada — Student Visa:**
- Apply online after Letter of Acceptance
- Processing: 8–12 weeks, usually no interview

**🇬🇧 UK — Student Visa (Tier 4):**
- Apply up to 6 months before start
- Processing: 3 weeks standard

**🇦🇺 Australia — Student Visa (Subclass 500):**
- Online, ~4 weeks processing

**💡 Key Tip:** Poonawalla Fincorp's loan sanction letter is accepted as financial proof for all visa applications!`,

  exam: () => `Test score strategy:

**📝 GRE (USA, Canada, Australia):**
- Target: **320+** for top 50; 310+ for top 200
- Quant **165+** expected for CS/Engineering
- Prep: 2–3 months · Cost: $220 (₹18K)

**🗣️ IELTS (UK, Australia, Canada):**
- Target: **7.0 overall**, no band below 6.5
- Prep: 4–6 weeks · Cost: ₹16,500

**📝 TOEFL (primarily USA):**
- Target: **100+** (most programs), 110+ for elite

**⚡ Pro tip:** Many programs now **waive GRE** — always check the specific program page before registering!`,

  sop: () => `Your SOP can make or break your application. Here's the formula:

**✍️ Winning SOP Structure (800–1000 words):**

- **Para 1 — Hook:** A specific moment that sparked your interest. NOT "Since childhood I loved computers."
- **Para 2 — Your Journey:** Quantified achievements — "Reduced inference time by 40%", not "I worked hard"
- **Para 3 — Why This Program:** Name specific professors, labs, or courses you've researched
- **Para 4 — Career Goals:** Specific role and company type, 5-year vision
- **Para 5 — Closing:** Confident, memorable final line

**❌ Most common Indian SOP mistakes:**
- "I am hardworking and dedicated"
- No specific professor mentions
- Passive voice throughout
- Generic opening paragraphs

**💡 Use the Essay AI tab** — paste your draft and get it polished instantly!`,

  scholarship: () => `Scholarships can significantly reduce your loan burden!

**🏆 Top Scholarships for Indian Students:**
- **Fulbright-Nehru Fellowship** (USA) — Full funding, highly prestigious
- **Chevening Scholarship** (UK) — Full UK government funding
- **Inlaks Shivdasani Foundation** — Up to $100K for top US/UK programs
- **Australia Awards** — Full government scholarship
- **Vanier Canada Graduate Scholarship** — $50K/year for PhD

**💡 Strategy:** Apply for scholarships AND secure your Poonawalla Fincorp loan simultaneously. If scholarship comes through, repay early — no prepayment penalty!`,

  general: () => `Welcome to EduPath AI! I'm here to guide your study-abroad journey. 🎓

**I can help you with:**
- 🎓 University recommendations (USA, UK, Canada, Australia, Germany)
- 💰 Education loan options from Poonawalla Fincorp
- 📊 ROI analysis — is the investment worth it?
- 🛂 Visa guidance by country
- ✍️ SOP / Essay improvement
- 🏆 Scholarship opportunities

**Try asking me:**
- *"I'm a CS student, 8.2 GPA, want MS in USA, budget ₹45L"*
- *"Best MBA programs in UK with 3 years experience"*
- *"What loans are available from Poonawalla Fincorp?"*
- *"How do I get an F1 visa?"*

Use the **quick buttons** above to jump right in! 👆`,
}

// ── Main export ────────────────────────────────────────────────────
export async function callClaude({ system, messages, maxTokens = 1000 }) {
  // Use real Claude if API key is set
  const apiKey = import.meta.env.VITE_ANTHROPIC_KEY
  if (apiKey && apiKey !== 'your_api_key_here' && apiKey.length > 10) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-calls': 'true',
        },
        body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: maxTokens, system, messages }),
      })
      const data = await response.json()
      return data.content?.[0]?.text || ''
    } catch {
      // fall through to mock
    }
  }

  // Smart mock — realistic delay
  await new Promise(r => setTimeout(r, 900 + Math.random() * 700))
  const lastMsg = messages[messages.length - 1]?.content || ''
  const intent  = detectIntent(lastMsg)
  const gpa     = extractGPA(lastMsg)
  const fn      = RESPONSES[intent] || RESPONSES.general
  return fn(gpa)
}
