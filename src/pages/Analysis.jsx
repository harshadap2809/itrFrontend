import React from 'react'
import { Link } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import { useDocuments } from '../context/DocumentsContext.jsx'
import { formatBytes, timeAgo } from '../utils/format.js'

const STATUS_META = {
  extracting: { label: 'Extracting…', color: 'text-brand-blue', bg: 'bg-brand-blue/10' },
  analyzing: { label: 'Analyzing…', color: 'text-brand-violet', bg: 'bg-brand-violet/10' },
  done: { label: 'Analyzed', color: 'text-risk-low', bg: 'bg-risk-low/10' },
  unsupported: { label: 'Needs backend', color: 'text-slate-500', bg: 'bg-slate-100' },
  error: { label: 'Failed', color: 'text-risk-high', bg: 'bg-risk-high/10' },
}

const riskBadge = (level) => {
  if (level === 'High') return 'text-risk-high bg-risk-high/10'
  if (level === 'Medium') return 'text-risk-medium bg-risk-medium/10'
  return 'text-risk-low bg-risk-low/10'
}

export default function Analysis() {
  const { documents } = useDocuments()
  const sorted = [...documents].sort(
    (a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt)
  )

  return (
    <AppShell>
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display font-extrabold text-2xl text-slate-900">
            Analysis
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Every document you&apos;ve uploaded, with its live status.
          </p>
        </div>
        <Link
          to="/upload"
          className="text-xs font-semibold text-white px-4 py-2.5 rounded-lg"
          style={{ background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }}
        >
          Upload Document
        </Link>
      </div>

      {sorted.length === 0 ? (
        <div className="bg-white rounded-xl2 border border-slate-100 p-14 text-center">
          <p className="text-sm text-slate-400 mb-4">
            Nothing to analyze yet — upload a document to get started.
          </p>
          <Link
            to="/upload"
            className="inline-block text-xs font-semibold text-white px-4 py-2 rounded-lg"
            style={{ background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }}
          >
            Upload a document
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl2 border border-slate-100 divide-y divide-slate-100">
          {sorted.map((doc) => {
            const meta = STATUS_META[doc.status] || STATUS_META.error
            return (
              <Link
                key={doc.id}
                to={`/analysis/${doc.id}`}
                className="flex flex-wrap items-center gap-3.5 gap-y-2 p-4 sm:p-5"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                  <FileIcon />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-800 truncate">
                    {doc.name}
                  </p>
                  <p className="text-xs text-slate-400">
                    {formatBytes(doc.size)} · Uploaded {timeAgo(doc.uploadedAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end ml-auto">
                  {doc.status === 'done' && doc.riskLevel && (
                    <span className={`text-[10.5px] font-semibold px-1.5 py-0.5 rounded ${riskBadge(doc.riskLevel)}`}>
                      {doc.riskScore}% {doc.riskLevel}
                    </span>
                  )}
                  <span className={`text-[10.5px] font-semibold px-2 py-1 rounded flex items-center gap-1.5 ${meta.color} ${meta.bg}`}>
                    {(doc.status === 'extracting' || doc.status === 'analyzing') && (
                      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    )}
                    {meta.label}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </AppShell>
  )
}

function FileIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v5h5" />
    </svg>
  )
}
