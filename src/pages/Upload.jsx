import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import { useDocuments } from '../context/DocumentsContext.jsx'
import { useSettings } from '../context/SettingsContext.jsx'
import { formatBytes, timeAgo } from '../utils/format.js'

const STATUS_META = {
  ready: { label: 'Ready to analyze', color: 'text-slate-500', bg: 'bg-slate-100' },
  extracting: { label: 'Extracting text…', color: 'text-brand-blue', bg: 'bg-brand-blue/10' },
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

export default function Upload() {
  const { documents, addDocument, analyzeDocument } = useDocuments()
  const { settings } = useSettings()
  const [dragOver, setDragOver] = useState(false)
  const [errors, setErrors] = useState([])
  const inputRef = useRef(null)

  async function handleFiles(fileList) {
    const files = Array.from(fileList)
    const newErrors = []

    for (const file of files) {
      const result = await addDocument(file, { autoAnalyze: settings.autoAnalysis })
      if (!result.ok) newErrors.push(`${file.name}: ${result.error}`)
    }

    if (newErrors.length) setErrors(newErrors)
  }

  function onDrop(e) {
    e.preventDefault()
    setDragOver(false)
    if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files)
  }

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="font-display font-extrabold text-2xl text-slate-900">
          Upload Document
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Upload your legal document and let AI analyze it for you.
        </p>
      </div>

      {errors.length > 0 && (
        <div className="mb-5 rounded-lg border border-risk-high/30 bg-risk-high/5 px-4 py-3">
          {errors.map((e) => (
            <p key={e} className="text-xs text-risk-high">{e}</p>
          ))}
        </div>
      )}

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`relative rounded-xl2 border-2 border-dashed bg-white p-10 sm:p-14 text-center transition ${
          dragOver ? 'border-brand-blue bg-brand-blue/5' : 'border-slate-200'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          accept=".pdf,.docx,.txt,.jpg,.jpeg,.png"
          onChange={(e) => e.target.files?.length && handleFiles(e.target.files)}
        />

        <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-brand-blue/10 flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4F7CFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 16V4M12 4 7 9M12 4l5 5" />
            <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
          </svg>
        </div>

        <p className="text-sm font-medium text-slate-700 mb-1">
          Drag &amp; drop your file here
        </p>
        <p className="text-xs text-slate-400 mb-5">or</p>

        <button
          onClick={() => inputRef.current?.click()}
          className="rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          style={{
            background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)',
            boxShadow: '0 8px 20px rgba(79,124,255,0.3)',
          }}
        >
          Browse File
        </button>

        <p className="text-[11px] text-slate-400 mt-5">
          Supported formats: PDF, DOCX, TXT, JPG, PNG (Max 30MB)
        </p>
      </div>

      <div className="mt-8">
        <h2 className="font-display font-bold text-[15px] text-slate-900 mb-3">
          Recent Uploads
        </h2>

        {documents.length === 0 ? (
          <div className="bg-white rounded-xl2 border border-slate-100 p-10 text-center">
            <p className="text-sm text-slate-400">
              Nothing uploaded yet — your files will show up here as soon as
              you add one.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-xl2 border border-slate-100 divide-y divide-slate-100">
            {documents.map((doc) => {
              const meta = STATUS_META[doc.status] || STATUS_META.error
              return (
                <Link
                  key={doc.id}
                  to={doc.status === 'done' ? `/analysis/${doc.id}` : '#'}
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
                      {doc.note ? ` · ${doc.note}` : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end ml-auto">
                    {doc.status === 'done' && doc.riskLevel && (
                      <span className={`text-[10.5px] font-semibold px-1.5 py-0.5 rounded ${riskBadge(doc.riskLevel)}`}>
                        {doc.riskScore}% {doc.riskLevel}
                      </span>
                    )}
                    {doc.status === 'ready' && (
                      <button
                        onClick={(e) => { e.preventDefault(); analyzeDocument(doc.id) }}
                        className="text-[10.5px] font-semibold px-2.5 py-1 rounded text-white"
                        style={{ background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }}
                      >
                        Analyze Now
                      </button>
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
      </div>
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
