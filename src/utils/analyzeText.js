const PATTERNS = {
  aadhaar: /\b\d{4}[ -]?\d{4}[ -]?\d{4}\b/g,
  pan: /\b[A-Z]{5}[0-9]{4}[A-Z]\b/g,
  email: /[\w.+-]+@[\w-]+\.[a-zA-Z]{2,}/g,
  mobile: /\b[6-9]\d{9}\b/g,
  ifsc: /\b[A-Z]{4}0[A-Z0-9]{6}\b/g,
}

const CLAUSE_CHECKS = [
  { key: 'signature', label: 'Signature', regex: /\bsign(ed|ature)?\b/i },
  { key: 'confidentiality', label: 'Confidentiality Clause', regex: /\bconfidential(ity)?\b/i },
  { key: 'termination', label: 'Termination Clause', regex: /\btermination\b/i },
  { key: 'penalty', label: 'Penalty Clause', regex: /\bpenalt(y|ies)|liquidated damages\b/i },
  { key: 'date', label: 'Dated', regex: /\b\d{1,2}[/-][01]?\d[/-]\d{2,4}\b|\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{4}\b/i },
]

/**
 * Runs real pattern matching against extracted text.
 * Nothing here is randomized — the same document always produces
 * the same result, and every number traces back to a regex hit.
 */
export function analyzeText(text) {
  if (!text || !text.trim()) {
    return null
  }

  const pii = {}
  for (const [key, regex] of Object.entries(PATTERNS)) {
    pii[key] = [...new Set(text.match(regex) || [])]
  }

  const clauses = CLAUSE_CHECKS.map((c) => ({
    ...c,
    found: c.regex.test(text),
  }))

  const missingClauses = clauses.filter((c) => !c.found).map((c) => c.label)

  // Deterministic risk points — every point traces to something real
  // that was actually found (or missing) in the document.
  let points = 8 // baseline: no document is ever "0 risk"
  points += pii.aadhaar.length * 20
  points += pii.pan.length * 15
  points += pii.ifsc.length * 15
  points += pii.mobile.length * 6
  points += pii.email.length * 4
  if (!clauses.find((c) => c.key === 'signature').found) points += 20
  if (!clauses.find((c) => c.key === 'date').found) points += 8
  if (clauses.find((c) => c.key === 'penalty').found) points += 8

  const riskScore = Math.max(4, Math.min(97, points))
  const riskLevel = riskScore >= 80 ? 'High' : riskScore >= 50 ? 'Medium' : 'Low'

  const wordCount = text.trim().split(/\s+/).filter(Boolean).length

  const piiFoundCount = Object.values(pii).reduce((sum, arr) => sum + arr.length, 0)

  return {
    pii,
    piiFoundCount,
    clauses,
    missingClauses,
    riskScore,
    riskLevel,
    wordCount,
  }
}

export function maskPii(value, type) {
  if (type === 'aadhaar') return value.replace(/\d(?=\d{4})/g, 'X')
  if (type === 'pan') return value.slice(0, 3) + 'XXXXX' + value.slice(-1)
  if (type === 'email') {
    const [user, domain] = value.split('@')
    return `${user.slice(0, 2)}***@${domain}`
  }
  if (type === 'mobile') return value.slice(0, 2) + 'XXXXXX' + value.slice(-2)
  return value
}
