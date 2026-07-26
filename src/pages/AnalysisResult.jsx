import React from 'react'
import { Link, useParams } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import { useDocuments } from '../context/DocumentsContext.jsx'
import { maskPii } from '../utils/analyzeText.js'
import { formatBytes, timeAgo } from '../utils/format.js'

const PII_LABELS = {
  aadhaar: 'Aadhaar Number',
  pan: 'PAN Number',
  email: 'Email Address',
  mobile: 'Mobile Number',
  ifsc: 'IFSC Code',
}

export default function AnalysisResult() {
  const { id } = useParams()
  const { documents } = useDocuments()
  const doc = documents.find((d) => d.id === id)

  if (!doc) {
    return (
      <AppShell>
        <div className="min-h-[50vh] flex items-center justify-center">
          <div className="text-center">
            <p className="text-sm text-slate-400 mb-4">
              We couldn&apos;t find that document. It may have been removed.
            </p>
            <Link
              to="/analysis"
              className="text-xs font-semibold text-white px-4 py-2 rounded-lg"
              style={{ background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }}
            >
              Back to Analysis
            </Link>
          </div>
        </div>
      </AppShell>
    )
  }

  const isProcessing = doc.status === 'extracting' || doc.status === 'analyzing'

  return (
    <AppShell>
      <Link to="/analysis" className="text-xs font-medium text-slate-400 hover:text-brand-blue inline-flex items-center gap-1 mb-4">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
        Back to Documents
      </Link>

      {isProcessing ? (
        <ProgressView doc={doc} />
      ) : doc.status === 'done' ? (
        <ResultView doc={doc} />
      ) : (
        <UnsupportedView doc={doc} />
      )}
    </AppShell>
  )
}

/* ---------------- processing state ---------------- */

function ProgressView({ doc }) {
  const percent = doc.status === 'extracting' ? 35 : doc.status === 'analyzing' ? 75 : 10
  const circumference = 2 * Math.PI * 54

  const steps = [
    { label: 'Document Uploaded', done: true, active: false },
    {
      label: 'Extracting Text',
      done: doc.status !== 'extracting',
      active: doc.status === 'extracting',
    },
    {
      label: 'Detecting Sensitive Data & Scoring Risk',
      done: false,
      active: doc.status === 'analyzing',
    },
  ]

  return (
    <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm p-8 sm:p-14 flex flex-col items-center text-center max-w-lg mx-auto">
      <p className="text-sm font-medium text-slate-800 mb-1">Analyzing Document…</p>
      <p className="text-xs text-slate-400 mb-8 truncate max-w-xs">{doc.name}</p>

      <div className="relative w-32 h-32 mb-8">
        <svg viewBox="0 0 120 120" className="w-32 h-32 -rotate-90">
          <circle cx="60" cy="60" r="54" fill="none" stroke="#EEF1F8" strokeWidth="8" />
          <circle
            cx="60" cy="60" r="54" fill="none"
            stroke="#4F7CFF" strokeWidth="8" strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (percent / 100) * circumference}
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-display font-extrabold text-2xl text-slate-800">
          {percent}%
        </span>
      </div>

      <div className="w-full flex flex-col gap-3 text-left">
        {steps.map((s) => (
          <div key={s.label} className="flex items-center gap-3">
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                s.done
                  ? 'bg-risk-low text-white'
                  : s.active
                  ? 'bg-brand-blue/15 text-brand-blue'
                  : 'bg-slate-100 text-slate-300'
              }`}
            >
              {s.done ? (
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
                <span className={`w-1.5 h-1.5 rounded-full bg-current ${s.active ? 'animate-pulse' : ''}`} />
              )}
            </span>
            <span className={`text-[13px] ${s.done ? 'text-slate-700' : s.active ? 'text-slate-700 font-medium' : 'text-slate-400'}`}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-slate-400 mt-8">
        This page updates automatically — no need to refresh.
      </p>
    </div>
  )
}

/* ---------------- unsupported / error state ---------------- */

function UnsupportedView({ doc }) {
  return (
    <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm p-10 sm:p-14 text-center max-w-lg mx-auto">
      <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5M12 16h.01" />
        </svg>
      </div>
      <p className="text-sm font-semibold text-slate-800 mb-1.5 truncate">{doc.name}</p>
      <p className="text-xs text-slate-400 leading-relaxed">
        {doc.note || 'This file could not be analyzed automatically.'}
      </p>
      <Link
        to="/upload"
        className="inline-block mt-6 text-xs font-semibold text-white px-4 py-2 rounded-lg"
        style={{ background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }}
      >
        Upload a different file
      </Link>
    </div>
  )
}

/* ---------------- full result ---------------- */

function ResultView({ doc }) {
  const circumference = 2 * Math.PI * 42
  const ringColor =
    doc.riskLevel === 'High' ? '#FF5C7A' : doc.riskLevel === 'Medium' ? '#F5B942' : '#3DDC97'

  const foundClauses = (doc.clauses || []).filter((c) => c.found)
  const piiEntries = Object.entries(doc.pii || {}).filter(([, vals]) => vals.length > 0)

  function downloadReport() {
    const lines = [
      `AI Legal Assistant — Security & Privacy Report`,
      `Document: ${doc.name}`,
      `Size: ${formatBytes(doc.size)}`,
      `Uploaded: ${new Date(doc.uploadedAt).toLocaleString()}`,
      `Word count: ${doc.wordCount ?? '—'}`,
      `Pages: ${doc.pageCount ?? '—'}`,
      ``,
      `Risk Score: ${doc.riskScore}/100 (${doc.riskLevel})`,
      ``,
      `Clauses found: ${foundClauses.map((c) => c.label).join(', ') || 'None detected'}`,
      `Missing clauses: ${(doc.missingClauses || []).join(', ') || 'None'}`,
      ``,
      `Sensitive data detected: ${doc.piiFoundCount || 0} item(s)`,
      ...piiEntries.map(
        ([key, vals]) => `  - ${PII_LABELS[key] || key}: ${vals.length} found (masked: ${vals.map((v) => maskPii(v, key)).join(', ')})`
      ),
      ``,
      `Generated locally by AI Legal Assistant. Full AI summarization requires the backend service.`,
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${doc.name.replace(/\.[^.]+$/, '')}-security-report.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <div className="flex items-start justify-between flex-wrap gap-3 mb-6">
        <div>
          <h1 className="font-display font-extrabold text-xl text-slate-900 truncate max-w-md">
            {doc.name}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Analyzed {timeAgo(doc.uploadedAt)} · {formatBytes(doc.size)}
            {doc.pageCount ? ` · ${doc.pageCount} page${doc.pageCount > 1 ? 's' : ''}` : ''}
          </p>
        </div>
        <button
          onClick={downloadReport}
          className="text-xs font-semibold text-white px-4 py-2.5 rounded-lg flex items-center gap-2"
          style={{ background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 15V3M12 15l-4-4M12 15l4-4" />
            <path d="M4 17v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
          </svg>
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* risk score */}
        <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm p-6 flex flex-col items-center text-center">
          <p className="text-xs text-slate-500 mb-4">Risk Score</p>
          <div className="relative w-28 h-28 mb-3">
            <svg viewBox="0 0 100 100" className="w-28 h-28 -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#EEF1F8" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="42" fill="none"
                stroke={ringColor} strokeWidth="8" strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - (doc.riskScore / 100) * circumference}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-display font-extrabold text-xl text-slate-800">
              {doc.riskScore}%
            </span>
          </div>
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ color: ringColor, background: `${ringColor}1A` }}
          >
            {doc.riskLevel} Risk
          </span>
        </div>

        {/* summary */}
        <div className="lg:col-span-2 bg-white rounded-xl2 border border-slate-100 shadow-sm p-6">
          <p className="text-xs text-slate-500 mb-3">Document Summary</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <SummaryStat label="Words" value={doc.wordCount ?? '—'} />
            <SummaryStat label="Pages" value={doc.pageCount ?? '—'} />
            <SummaryStat label="Clauses Found" value={foundClauses.length} />
            <SummaryStat label="Sensitive Items" value={doc.piiFoundCount || 0} />
          </div>
          <p className="text-[11px] text-slate-400 mt-5 leading-relaxed">
            Computed locally from the document&apos;s actual text — clause and
            risk detection run on real pattern matching. Narrative AI
            summarization (case overview, plain-English explanation) needs
            the FastAPI + Gemini backend, not yet connected.
          </p>
        </div>

        {/* clauses found */}
        <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm p-6">
          <p className="text-xs text-slate-500 mb-3">Clauses Detected</p>
          {foundClauses.length === 0 ? (
            <p className="text-xs text-slate-400">None detected.</p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {foundClauses.map((c) => (
                <div key={c.key} className="flex items-center gap-2 text-[13px] text-slate-700">
                  <span className="w-4 h-4 rounded-full bg-risk-low/15 text-risk-low flex items-center justify-center shrink-0">
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  {c.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* missing clauses */}
        <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm p-6">
          <p className="text-xs text-slate-500 mb-3">Missing Clauses</p>
          {(doc.missingClauses || []).length === 0 ? (
            <p className="text-xs text-slate-400">Nothing flagged as missing.</p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {doc.missingClauses.map((label) => (
                <div key={label} className="flex items-center gap-2 text-[13px] text-slate-700">
                  <span className="w-4 h-4 rounded-full bg-risk-medium/15 text-risk-medium flex items-center justify-center shrink-0">
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 8v5M12 16h.01" />
                    </svg>
                  </span>
                  {label}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* PII findings */}
        <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm p-6">
          <p className="text-xs text-slate-500 mb-3">Sensitive Data Found</p>
          {piiEntries.length === 0 ? (
            <p className="text-xs text-slate-400">No sensitive patterns detected.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {piiEntries.map(([key, vals]) => (
                <div key={key}>
                  <p className="text-[11px] font-semibold text-slate-500 mb-1">
                    {PII_LABELS[key] || key} · {vals.length}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {vals.map((v) => (
                      <span
                        key={v}
                        className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600"
                      >
                        {maskPii(v, key)}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function SummaryStat({ label, value }) {
  return (
    <div>
      <p className="font-display font-extrabold text-lg text-slate-800">{value}</p>
      <p className="text-[11px] text-slate-400">{label}</p>
    </div>
  )
}
