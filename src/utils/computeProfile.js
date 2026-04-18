// src/utils/computeProfile.js
export function computeProfile(profile) {
  const gpa = parseFloat(profile.gpa || 7)

  const admissionScore =
    gpa >= 9 ? 90 :
    gpa >= 8 ? 80 :
    gpa >= 7 ? 65 : 50

  const loan =
    gpa >= 8.5 ? 60 :
    gpa >= 7 ? 40 : 25

  const roi =
    profile.country === 'USA' ? 80 :
    profile.country === 'Canada' ? 70 :
    profile.country === 'UK' ? 65 : 60

  const advice = []
  if (gpa < 8) advice.push('Improve GPA or target safe universities')
  if (!profile.country) advice.push('Select your target country')
  if (!profile.course) advice.push('Choose a target course')
  advice.push('Prepare your SOP early')
  advice.push('Apply to at least 3 universities')

  return { admissionScore, loan, roi, advice }
}
