// src/data/universities.js
// Mock database of universities. Extend this for more coverage.

export const UNIVERSITIES = [
  // USA
  { name: 'MIT', country: 'USA', qs: 1,   courses: ['MS CS', 'MS EE'],         tuitionL: 60, acceptRate: 4  },
  { name: 'Stanford',  country: 'USA', qs: 5,   courses: ['MS CS', 'MBA', 'MS EE'], tuitionL: 62, acceptRate: 5  },
  { name: 'Carnegie Mellon', country: 'USA', qs: 52,  courses: ['MS CS', 'MS DS'],      tuitionL: 58, acceptRate: 12 },
  { name: 'UC San Diego',    country: 'USA', qs: 110, courses: ['MS CS', 'MS DS', 'MS EE'], tuitionL: 42, acceptRate: 34 },
  { name: 'Northeastern',    country: 'USA', qs: 300, courses: ['MS CS', 'MS DS'],      tuitionL: 38, acceptRate: 42 },
  { name: 'Arizona State',   country: 'USA', qs: 400, courses: ['MS CS', 'MS EE'],      tuitionL: 28, acceptRate: 62 },
  // UK
  { name: 'University of Oxford',    country: 'UK', qs: 3,   courses: ['MBA', 'MS Finance'],   tuitionL: 55, acceptRate: 17 },
  { name: 'Imperial College London', country: 'UK', qs: 8,   courses: ['MS CS', 'MS EE'],      tuitionL: 48, acceptRate: 14 },
  { name: 'University of Edinburgh', country: 'UK', qs: 27,  courses: ['MS CS', 'MS DS'],      tuitionL: 36, acceptRate: 30 },
  { name: 'University of Manchester',country: 'UK', qs: 34,  courses: ['MS CS', 'MBA'],        tuitionL: 32, acceptRate: 38 },
  // Canada
  { name: 'University of Toronto', country: 'Canada', qs: 21,  courses: ['MS CS', 'MS DS'],   tuitionL: 35, acceptRate: 40 },
  { name: 'UBC',                   country: 'Canada', qs: 34,  courses: ['MS CS', 'MS EE'],   tuitionL: 30, acceptRate: 45 },
  { name: 'McGill',                country: 'Canada', qs: 46,  courses: ['MS CS', 'MBA'],     tuitionL: 28, acceptRate: 38 },
  { name: 'Waterloo',              country: 'Canada', qs: 112, courses: ['MS CS', 'MS EE'],   tuitionL: 25, acceptRate: 50 },
  // Australia
  { name: 'University of Melbourne', country: 'Australia', qs: 33,  courses: ['MS CS', 'MBA'],   tuitionL: 38, acceptRate: 42 },
  { name: 'UNSW Sydney',             country: 'Australia', qs: 45,  courses: ['MS CS', 'MS EE'], tuitionL: 34, acceptRate: 47 },
  // Germany
  { name: 'TU Munich',   country: 'Germany', qs: 37,  courses: ['MS CS', 'MS EE'],   tuitionL: 2,  acceptRate: 8  },
  { name: 'KIT',         country: 'Germany', qs: 119, courses: ['MS CS', 'MS EE'],   tuitionL: 1,  acceptRate: 30 },
]

// Expected starting salary in INR lakhs per year
export const SALARY_DATA = {
  USA:       { 'MS CS': 95, 'MS DS': 88, 'MBA': 108, 'MS EE': 84, 'MS Finance': 80 },
  UK:        { 'MS CS': 58, 'MS DS': 54, 'MBA': 72,  'MS EE': 52, 'MS Finance': 60 },
  Canada:    { 'MS CS': 68, 'MS DS': 62, 'MBA': 76,  'MS EE': 60, 'MS Finance': 55 },
  Australia: { 'MS CS': 62, 'MS DS': 56, 'MBA': 68,  'MS EE': 54, 'MS Finance': 50 },
  Germany:   { 'MS CS': 50, 'MS DS': 48, 'MBA': 60,  'MS EE': 48, 'MS Finance': 44 },
}

export const COUNTRIES = ['USA', 'UK', 'Canada', 'Australia', 'Germany']
export const COURSES   = ['MS CS', 'MS DS', 'MBA', 'MS EE', 'MS Finance']

export const LOAN_PRODUCTS = {
  name: 'Poonawalla Fincorp Education Loan',
  maxAmount: 150,      // lakhs
  noCollateralUpTo: 40, // lakhs
  minRate: 10.25,
  maxRate: 14,
  maxTenure: 12,       // years
  moratoriumPeriod: 'Course duration + 6 months',
  features: [
    'No collateral up to ₹40L',
    'Covers tuition + living + travel',
    'Moratorium: course + 6 months',
    'Flexible repayment up to 12 years',
    'Quick digital approval',
  ],
}
