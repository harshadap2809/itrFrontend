const STOPWORDS = new Set([
  'the', 'is', 'a', 'an', 'of', 'to', 'and', 'in', 'on', 'for', 'what',
  'are', 'how', 'do', 'does', 'this', 'that', 'it', 'i', 'you', 'your',
  'my', 'be', 'was', 'were', 'with', 'as', 'at', 'by', 'or', 'which',
  'who', 'me', 'can', 'tell', 'about', 'there', 'any',
])

function tokenize(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
}

function meaningfulTokens(str) {
  return tokenize(str).filter((t) => !STOPWORDS.has(t) && t.length > 2)
}

function splitSentences(text) {
  return text
    .split(/(?<=[.?!])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15)
}

/**
 * Real extractive search — no LLM involved. Scores each sentence in the
 * document by how many meaningful question-words it contains, and returns
 * the best real matches, verbatim from the document.
 */
export function findRelevantSentences(question, text, limit = 3) {
  const qTokens = meaningfulTokens(question)
  if (!qTokens.length || !text) return []

  const sentences = splitSentences(text)
  const scored = sentences
    .map((sentence) => {
      const sTokens = new Set(meaningfulTokens(sentence))
      let score = 0
      qTokens.forEach((t) => { if (sTokens.has(t)) score++ })
      return { sentence, score }
    })
    .filter((s) => s.score > 0)

  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, limit).map((s) => s.sentence)
}
