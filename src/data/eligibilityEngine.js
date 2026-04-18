// src/data/eligibilityEngine.js
// Pure JS rule engine — no backend needed.
// Mirrors what a real NBFC scoring model would look at.

export function calculateEligibility(profile) {
  let score = 0
  const breakdown = []

  // 1. Academic score (max 30)
  const gpaScore = { 'Below 6.0': 5, '6.0–6.9': 12, '7.0–7.9': 20, '8.0–8.9': 26, '9.0+': 30 }
  const g = gpaScore[profile.gpa] || 0
  score += g
  breakdown.push({ label: 'Academic score', points: g, max: 30 })

  // 2. University tier (max 25)
  const uniScore = {
    'Top 50 globally': 25,
    'Top 50–200': 18,
    'Top 200–500': 11,
    'Not ranked / other': 5,
  }
  const u = uniScore[profile.universityTier] || 5
  score += u
  breakdown.push({ label: 'University tier', points: u, max: 25 })

  // 3. Admission offer status (max 15)
  const offerScore = {
    'Confirmed offer letter': 15,
    'Conditional offer': 10,
    'Applied, awaiting result': 5,
    'Not yet applied': 2,
  }
  const o = offerScore[profile.offerStatus] || 2
  score += o
  breakdown.push({ label: 'Admission status', points: o, max: 15 })

  // 4. Co-applicant (max 15)
  const coScore = {
    'Salaried parent / guardian': 15,
    'Self-employed parent': 12,
    'Spouse (employed)': 12,
    'No co-applicant': 3,
  }
  const c = coScore[profile.coApplicant] || 3
  score += c
  breakdown.push({ label: 'Co-applicant', points: c, max: 15 })

  // 5. Family income (max 10)
  const incScore = {
    'Below ₹3L/yr': 2,
    '₹3L–₹6L/yr': 5,
    '₹6L–₹10L/yr': 7,
    '₹10L–₹20L/yr': 9,
    'Above ₹20L/yr': 10,
  }
  const i = incScore[profile.familyIncome] || 5
  score += i
  breakdown.push({ label: 'Family income', points: i, max: 10 })

  // 6. Collateral (max 5)
  const colScore = {
    'Property (residential)': 5,
    'FD / securities': 4,
    'No collateral': 0,
  }
  const col = colScore[profile.collateral] || 0
  score += col
  breakdown.push({ label: 'Collateral', points: col, max: 5 })

  // --- Decision ---
  const requestedL = parseInt(profile.loanAmountL) || 30
  let maxLoan, rate, tenure, status, verdict, color

  if (score >= 72) {
    maxLoan  = Math.min(requestedL, 150)
    rate     = '10.25%'
    tenure   = '12 years'
    status   = 'Eligible ✅'
    verdict  = `Strong profile! You qualify for our best rate. Your degree from a top university and solid academics make you a priority applicant.`
    color    = '#10b981'
  } else if (score >= 50) {
    maxLoan  = Math.min(requestedL, 60)
    rate     = '11.5%'
    tenure   = '10 years'
    status   = 'Conditionally Eligible ⚡'
    verdict  = `Good profile with some conditions. Adding a strong co-applicant or securing your admission offer could improve your offer significantly.`
    color    = '#f59e0b'
  } else {
    maxLoan  = Math.min(requestedL, 25)
    rate     = '13%'
    tenure   = '8 years'
    status   = 'Eligible with conditions 📋'
    verdict  = `You qualify for a partial loan. We recommend improving your GPA, securing an admission offer, or adding a co-applicant to unlock higher amounts.`
    color    = '#ef4444'
  }

  // EMI calculation (reducing balance)
  const principal = maxLoan * 100000
  const monthlyRate = 0.105 / 12
  const months = parseInt(tenure) * 12
  const emi = Math.round((principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months)))
  const totalRepay = Math.round(emi * months / 100000 * 10) / 10

  return {
    score,
    maxScore: 100,
    breakdown,
    maxLoan,
    rate,
    tenure,
    status,
    verdict,
    color,
    emi,
    totalRepay,
  }
}
