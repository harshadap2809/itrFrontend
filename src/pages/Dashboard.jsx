import React from 'react'
import { Link } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import { useDocuments } from '../context/DocumentsContext.jsx'
import { useProfile } from '../context/ProfileContext.jsx'
import { formatBytes, timeAgo } from '../utils/format.js'

const QUICK_ACTIONS = [
  {
    title: 'Upload New Document',
    desc: 'Upload and analyze a new document',
    to: '/upload',
    icon: UploadIcon,
    accent: '#4F7CFF',
  },
  {
    title: 'AI Chat Assistant',
    desc: 'Ask questions about your documents',
    to: '/chatbot',
    icon: ChatIcon,
    accent: '#9B5CFF',
  },
  {
    title: 'View All Analysis',
    desc: 'See all analyzed documents',
    to: '/analysis',
    icon: ChartIcon,
    accent: '#3DDC97',
  },
  {
    title: 'Generate Summary Report',
    desc: 'Download summary of all documents',
    to: '/summary',
    icon: ReportIcon,
    accent: '#F5B942',
  },
]

function riskColor(level) {
  if (level === 'High') return { text: 'text-risk-high', bg: 'bg-risk-high/10' }
  if (level === 'Medium') return { text: 'text-risk-medium', bg: 'bg-risk-medium/10' }
  return { text: 'text-risk-low', bg: 'bg-risk-low/10' }
}

export default function Dashboard() {
  const { documents } = useDocuments()
  const { profile } = useProfile()

  const totalDocuments = documents.length
  const analyzedDocs = documents.filter((d) => d.status === 'done')
  const documentsAnalyzed = analyzedDocs.length
  const avgRiskScore = analyzedDocs.length
    ? Math.round(
        analyzedDocs.reduce((sum, d) => sum + d.riskScore, 0) / analyzedDocs.length
      )
    : null
  const avgRiskLevel = avgRiskScore == null
    ? null
    : avgRiskScore >= 80 ? 'High' : avgRiskScore >= 50 ? 'Medium' : 'Low'

  const recentDocs = [...documents]
    .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))
    .slice(0, 5)

  const STATS = [
    {
      label: 'Total Documents',
      value: String(totalDocuments),
      delta: totalDocuments ? `${formatBytes(documents.reduce((s, d) => s + d.size, 0))} total` : 'Upload your first document',
      tone: 'neutral',
      accent: '#9B5CFF',
      icon: FolderIcon,
    },
    {
      label: 'Documents Analyzed',
      value: String(documentsAnalyzed),
      delta: totalDocuments ? `${documentsAnalyzed} of ${totalDocuments} complete` : 'No documents yet',
      tone: 'neutral',
      accent: '#3DDC97',
      icon: CheckShieldIcon,
    },
    {
      label: 'Average Risk Score',
      value: avgRiskScore != null ? `${avgRiskScore}%` : '—',
      delta: avgRiskLevel ? `${avgRiskLevel} Risk` : 'Analyze a document to see this',
      tone: avgRiskLevel === 'High' ? 'high' : avgRiskLevel === 'Medium' ? 'medium' : 'neutral',
      accent: '#F5B942',
      icon: GaugeIcon,
    },
    {
      label: 'AI Queries',
      value: '0',
      delta: 'Chat with a document to start',
      tone: 'neutral',
      accent: '#4F7CFF',
      icon: SparkIcon,
    },
  ]

  return (
    <AppShell>
      <div className="mb-7">
        <h1 className="font-display font-extrabold text-2xl text-slate-900">
          Welcome back, {profile.fullName.split(' ')[0]}! 👋
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Here&apos;s what&apos;s happening with your documents today.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="bg-white rounded-xl2 border border-slate-100 shadow-sm p-5"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-slate-500 mb-1.5">{s.label}</p>
                <p className="font-display font-extrabold text-2xl text-slate-900">
                  {s.value}
                </p>
              </div>
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: `${s.accent}1A` }}
              >
                <s.icon color={s.accent} />
              </div>
            </div>
            <p
              className={`text-xs font-medium ${
                s.tone === 'high'
                  ? 'text-risk-high'
                  : s.tone === 'medium'
                  ? 'text-risk-medium'
                  : 'text-slate-400'
              }`}
            >
              {s.delta}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white rounded-xl2 border border-slate-100 shadow-sm p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-[15px] text-slate-900">
              Recent Documents
            </h2>
            <Link to="/analysis" className="text-xs font-semibold text-brand-blue hover:underline">
              View All
            </Link>
          </div>

          {recentDocs.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-slate-400 mb-3">
                No documents yet. Upload one to see it analyzed here.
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
            <div className="flex flex-col divide-y divide-slate-100">
              {recentDocs.map((doc) => {
                const c = doc.riskLevel ? riskColor(doc.riskLevel) : null
                return (
                  <Link
                    key={doc.id}
                    to={doc.status === 'done' ? `/analysis/${doc.id}` : '/upload'}
                    className="flex flex-wrap items-center gap-3.5 gap-y-2 py-3.5 first:pt-0 last:pb-0 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                      <FileIcon />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-800 truncate group-hover:text-brand-blue transition">
                        {doc.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        {doc.status === 'done' ? 'Analyzed' : doc.status === 'unsupported' ? 'Needs backend' : 'Analyzing…'} {timeAgo(doc.uploadedAt)}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      {doc.status === 'done' ? (
                        <>
                          <p className="text-sm font-bold text-slate-800">{doc.riskScore}%</p>
                          <span className={`text-[10.5px] font-semibold px-1.5 py-0.5 rounded ${c.text} ${c.bg}`}>
                            {doc.riskLevel}
                          </span>
                        </>
                      ) : (
                        <span className="text-[10.5px] font-semibold px-1.5 py-0.5 rounded text-slate-400 bg-slate-100">
                          {doc.status === 'unsupported' ? 'Pending' : 'Working…'}
                        </span>
                      )}
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm p-5 sm:p-6">
          <h2 className="font-display font-bold text-[15px] text-slate-900 mb-4">
            Quick Actions
          </h2>
          <div className="flex flex-col gap-2">
            {QUICK_ACTIONS.map((a) => (
              <Link
                key={a.title}
                to={a.to}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition group"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: `${a.accent}1A` }}
                >
                  <a.icon color={a.accent} />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-slate-800 group-hover:text-brand-blue transition">
                    {a.title}
                  </p>
                  <p className="text-[11.5px] text-slate-400 truncate">{a.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

function iconBase(color) {
  return {
    width: 19,
    height: 19,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }
}

function FolderIcon({ color }) {
  return (
    <svg {...iconBase(color)}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    </svg>
  )
}
function CheckShieldIcon({ color }) {
  return (
    <svg {...iconBase(color)}>
      <path d="M12 3 4 6v6c0 5 3.4 8.7 8 9 4.6-.3 8-4 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
function GaugeIcon({ color }) {
  return (
    <svg {...iconBase(color)}>
      <path d="M4 15a8 8 0 1 1 16 0" />
      <path d="M12 15 15.5 9" />
    </svg>
  )
}
function SparkIcon({ color }) {
  return (
    <svg {...iconBase(color)}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
    </svg>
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
function UploadIcon({ color }) {
  return (
    <svg {...iconBase(color)}>
      <path d="M12 16V4M12 4 7 9M12 4l5 5" />
      <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
    </svg>
  )
}
function ChatIcon({ color }) {
  return (
    <svg {...iconBase(color)}>
      <path d="M4 4h16v12H8l-4 4V4Z" />
    </svg>
  )
}
function ChartIcon({ color }) {
  return (
    <svg {...iconBase(color)}>
      <path d="M4 20V10M12 20V4M20 20v-7" />
    </svg>
  )
}
function ReportIcon({ color }) {
  return (
    <svg {...iconBase(color)}>
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v5h5M9 13h6M9 17h3" />
    </svg>
  )
}
