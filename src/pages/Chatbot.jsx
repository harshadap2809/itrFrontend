import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import { useDocuments } from '../context/DocumentsContext.jsx'
import { findRelevantSentences } from '../utils/simpleQA.js'
import { maskPii } from '../utils/analyzeText.js'

const SUGGESTIONS = [
  'What is the risk score?',
  'Are there any missing clauses?',
  'What sensitive data was found?',
  'Does it mention termination?',
]

function buildAnswer(question, doc, text) {
  const q = question.toLowerCase()

  if (q.includes('risk')) {
    return `This document scored ${doc.riskScore}/100 — ${doc.riskLevel} risk. That's calculated from what was actually detected: missing signature, dates, penalty language, and any sensitive data found — not an AI guess.`
  }

  if (q.includes('missing') && q.includes('clause')) {
    return doc.missingClauses?.length
      ? `Clauses not found in this document: ${doc.missingClauses.join(', ')}.`
      : `No expected clauses were flagged as missing.`
  }

  if (q.includes('clause') || q.includes('contain')) {
    const found = (doc.clauses || []).filter((c) => c.found).map((c) => c.label)
    return found.length
      ? `Clauses detected: ${found.join(', ')}.`
      : `I didn't detect any of the standard clauses I check for (signature, confidentiality, termination, penalty, date).`
  }

  if (q.includes('sensitive') || q.includes('pii') || q.includes('privacy') || q.includes('aadhaar') || q.includes('pan') || q.includes('email') || q.includes('mobile')) {
    const entries = Object.entries(doc.pii || {}).filter(([, v]) => v.length > 0)
    if (!entries.length) return `No Aadhaar, PAN, email, mobile, or IFSC patterns were found in this document.`
    return `Found ${doc.piiFoundCount} sensitive item(s): ${entries
      .map(([key, vals]) => `${vals.length} ${key} (e.g. ${maskPii(vals[0], key)})`)
      .join(', ')}.`
  }

  if (q.includes('summar')) {
    return `Full AI summarization needs the FastAPI + Gemini backend, which isn't connected yet. What I can tell you for real: this document is ${doc.wordCount} words${doc.pageCount ? ` across ${doc.pageCount} page(s)` : ''}, with a risk score of ${doc.riskScore}/100.`
  }

  const matches = findRelevantSentences(question, text, 3)
  if (matches.length) {
    return `Here's what I found in the document that matches:\n\n${matches.map((s) => `"${s}"`).join('\n\n')}`
  }

  return `I couldn't find anything matching that in the document's text. Try asking about its risk score, clauses, or sensitive data — or ask something closer to the document's actual wording.`
}

export default function Chatbot() {
  const { documents, getText } = useDocuments()
  const analyzedDocs = documents.filter((d) => d.status === 'done')

  const [selectedId, setSelectedId] = useState(analyzedDocs[0]?.id || null)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const scrollRef = useRef(null)

  const selectedDoc = documents.find((d) => d.id === selectedId)

  useEffect(() => {
    if (!selectedId && analyzedDocs.length) setSelectedId(analyzedDocs[0].id)
  }, [analyzedDocs, selectedId])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  function send(text) {
    const question = (text ?? input).trim()
    if (!question) return

    if (!selectedDoc) {
      setMessages((m) => [
        ...m,
        { role: 'user', content: question },
        { role: 'assistant', content: 'Select an analyzed document above first, then ask me anything about it.' },
      ])
      setInput('')
      return
    }

    const docText = getText(selectedDoc.id)
    const answer = buildAnswer(question, selectedDoc, docText)

    setMessages((m) => [
      ...m,
      { role: 'user', content: question },
      { role: 'assistant', content: answer },
    ])
    setInput('')
  }

  if (analyzedDocs.length === 0) {
    return (
      <AppShell>
        <div className="min-h-[55vh] flex items-center justify-center">
          <div className="text-center max-w-sm">
            <p className="text-sm font-semibold text-slate-800 mb-1.5">
              No analyzed documents yet
            </p>
            <p className="text-xs text-slate-400 mb-5">
              Upload and analyze a document first — then you can chat with it
              here.
            </p>
            <Link
              to="/upload"
              className="inline-block text-xs font-semibold text-white px-4 py-2 rounded-lg"
              style={{ background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }}
            >
              Upload a document
            </Link>
          </div>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="mb-5">
        <h1 className="font-display font-extrabold text-2xl text-slate-900">
          AI Chatbot
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Ask me anything about your documents.
        </p>
      </div>

      {/* document selector */}
      <div className="flex flex-wrap gap-2 mb-5">
        {analyzedDocs.map((d) => (
          <button
            key={d.id}
            onClick={() => setSelectedId(d.id)}
            className={`text-xs font-medium px-3 py-1.5 rounded-full border transition truncate max-w-[220px] ${
              selectedId === d.id
                ? 'bg-brand-blue text-white border-brand-blue'
                : 'bg-white text-slate-600 border-slate-200 hover:border-brand-blue/50'
            }`}
            title={d.name}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm flex flex-col h-[62vh]">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {messages.length === 0 && (
            <div className="flex flex-col gap-2">
              <p className="text-xs text-slate-400 mb-1">Try asking:</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-xs text-brand-blue bg-brand-blue/5 border border-brand-blue/20 rounded-full px-3 py-1.5 hover:bg-brand-blue/10"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[80%] rounded-xl2 px-4 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-wrap ${
                m.role === 'user'
                  ? 'self-end text-white'
                  : 'self-start bg-slate-50 text-slate-700 border border-slate-100'
              }`}
              style={
                m.role === 'user'
                  ? { background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }
                  : undefined
              }
            >
              {m.content}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); send() }}
          className="flex items-center gap-3 border-t border-slate-100 p-4"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question..."
            className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
          />
          <button
            type="submit"
            className="w-10 h-10 shrink-0 rounded-lg flex items-center justify-center text-white"
            style={{ background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }}
            aria-label="Send"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
          </button>
        </form>
      </div>
    </AppShell>
  )
}
