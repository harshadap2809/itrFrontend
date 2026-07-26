import React from 'react'
import { Link } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import { useDocuments } from '../context/DocumentsContext.jsx'
import { formatBytes, timeAgo } from '../utils/format.js'

const riskBadge = (level) => {
  if (level === 'High') return 'text-risk-high bg-risk-high/10'
  if (level === 'Medium') return 'text-risk-medium bg-risk-medium/10'
  return 'text-risk-low bg-risk-low/10'
}

export default function Summary() {
  const { documents } = useDocuments()
  const analyzed = documents.filter((d) => d.status === 'done')

  const totalWords = analyzed.reduce((s, d) => s + (d.wordCount || 0), 0)
  const totalPii = analyzed.reduce((s, d) => s + (d.piiFoundCount || 0), 0)
  const avgRisk = analyzed.length
    ? Math.round(analyzed.reduce((s, d) => s + d.riskScore, 0) / analyzed.length)
    : null
  const highRiskCount = analyzed.filter((d) => d.riskLevel === 'High').length

  function downloadSummary() {
    const lines = [
      'AI Legal Assistant — Summary Report',
      `Generated: ${new Date().toLocaleString()}`,
      '',
      `Total documents: ${documents.length}`,
      `Analyzed: ${analyzed.length}`,
      `Average risk score: ${avgRisk != null ? `${avgRisk}/100` : '—'}`,
      `High risk documents: ${highRiskCount}`,
      `Sensitive data items found (all docs): ${totalPii}`,
      '',
      '--- Per document ---',
      ...analyzed.map((d) =>
        [
          `\n${d.name}`,
          `  Size: ${formatBytes(d.size)}`,
          `  Uploaded: ${new Date(d.uploadedAt).toLocaleString()}`,
          `  Words: ${d.wordCount ?? '—'}${d.pageCount ? ` · Pages: ${d.pageCount}` : ''}`,
          `  Risk: ${d.riskScore}/100 (${d.riskLevel})`,
          `  Clauses found: ${(d.clauses || []).filter((c) => c.found).map((c) => c.label).join(', ') || 'None'}`,
          `  Missing clauses: ${(d.missingClauses || []).join(', ') || 'None'}`,
          `  Sensitive items: ${d.piiFoundCount || 0}`,
        ].join('\n')
      ),
      '',
      'Generated locally by AI Legal Assistant. Full AI narrative summaries require the backend service.',
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ai-legal-assistant-summary-report.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  if (documents.length === 0) {
    return (
      <AppShell>
        <div className="min-h-[55vh] flex items-center justify-center">
          <div className="text-center max-w-sm">
            <p className="text-sm font-semibold text-slate-800 mb-1.5">
              Nothing to summarize yet
            </p>
            <p className="text-xs text-slate-400 mb-5">
              Upload and analyze at least one document to generate a summary
              report.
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
      <div className="flex items-start justify-between flex-wrap gap-3 mb-6">
        <div>
          <h1 className="font-display font-extrabold text-2xl text-slate-900">
            Summary Report
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            A real, computed overview of everything you&apos;ve analyzed.
          </p>
        </div>
        <button
          onClick={downloadSummary}
          disabled={!analyzed.length}
          className="text-xs font-semibold text-white px-4 py-2.5 rounded-lg flex items-center gap-2 disabled:opacity-40"
          style={{ background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 15V3M12 15l-4-4M12 15l4-4" />
            <path d="M4 17v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
          </svg>
          Download Report
        </button>
      </div>

      {/* aggregate stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Documents Analyzed" value={`${analyzed.length} / ${documents.length}`} />
        <StatCard label="Average Risk Score" value={avgRisk != null ? `${avgRisk}%` : '—'} />
        <StatCard label="High Risk Documents" value={String(highRiskCount)} tone={highRiskCount ? 'high' : 'neutral'} />
        <StatCard label="Sensitive Items Found" value={String(totalPii)} tone={totalPii ? 'medium' : 'neutral'} />
      </div>

      {/* per document table */}
      <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100">
          <h2 className="font-display font-bold text-[15px] text-slate-900">
            Per‑Document Breakdown
          </h2>
        </div>

        {/* desktop table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wide text-slate-400 border-b border-slate-100">
                <th className="px-6 py-3 font-medium">Document</th>
                <th className="px-4 py-3 font-medium">Uploaded</th>
                <th className="px-4 py-3 font-medium">Words</th>
                <th className="px-4 py-3 font-medium">Sensitive</th>
                <th className="px-6 py-3 font-medium">Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {documents.map((d) => (
                <tr key={d.id}>
                  <td className="px-6 py-3.5">
                    <Link to={`/analysis/${d.id}`} className="font-medium text-slate-800 hover:text-brand-blue truncate block max-w-[220px]">
                      {d.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 text-slate-500 whitespace-nowrap">{timeAgo(d.uploadedAt)}</td>
                  <td className="px-4 py-3.5 text-slate-500">{d.wordCount ?? '—'}</td>
                  <td className="px-4 py-3.5 text-slate-500">{d.piiFoundCount || 0}</td>
                  <td className="px-6 py-3.5">
                    {d.status === 'done' ? (
                      <span className={`text-[10.5px] font-semibold px-1.5 py-0.5 rounded ${riskBadge(d.riskLevel)}`}>
                        {d.riskScore}% {d.riskLevel}
                      </span>
                    ) : (
                      <span className="text-[10.5px] font-semibold px-1.5 py-0.5 rounded text-slate-400 bg-slate-100">
                        {d.status === 'unsupported' ? 'Pending' : d.status === 'ready' ? 'Ready' : 'Working…'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* mobile stacked list */}
        <div className="sm:hidden divide-y divide-slate-100">
          {documents.map((d) => (
            <Link key={d.id} to={`/analysis/${d.id}`} className="block px-5 py-4">
              <p className="text-sm font-medium text-slate-800 truncate mb-1">{d.name}</p>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{timeAgo(d.uploadedAt)}</span>
                {d.status === 'done' ? (
                  <span className={`text-[10.5px] font-semibold px-1.5 py-0.5 rounded ${riskBadge(d.riskLevel)}`}>
                    {d.riskScore}% {d.riskLevel}
                  </span>
                ) : (
                  <span className="text-[10.5px] font-semibold px-1.5 py-0.5 rounded text-slate-400 bg-slate-100">
                    {d.status === 'unsupported' ? 'Pending' : d.status === 'ready' ? 'Ready' : 'Working…'}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  )
}

function StatCard({ label, value, tone = 'neutral' }) {
  return (
    <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm p-4 sm:p-5">
      <p className="text-[11px] sm:text-xs text-slate-500 mb-1.5">{label}</p>
      <p
        className={`font-display font-extrabold text-xl sm:text-2xl ${
          tone === 'high' ? 'text-risk-high' : tone === 'medium' ? 'text-risk-medium' : 'text-slate-900'
        }`}
      >
        {value}
      </p>
    </div>
  )
}
