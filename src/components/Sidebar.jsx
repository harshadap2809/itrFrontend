import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import ScaleEmblem from './ScaleEmblem.jsx'

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: GridIcon },
  { label: 'Upload', path: '/upload', icon: UploadIcon },
  { label: 'Analysis', path: '/analysis', icon: ChartIcon },
  { label: 'Chatbot', path: '/chatbot', icon: ChatIcon },
  { label: 'Summary', path: '/summary', icon: DocIcon },
  { label: 'Profile', path: '/profile', icon: UserIcon },
  { label: 'Settings', path: '/settings', icon: GearIcon },
]

export default function Sidebar({ mobileOpen = false, onClose = () => {} }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (
    <>
      {/* mobile scrim */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen w-[240px] shrink-0 bg-bg-1 border-r border-white/[0.06] flex flex-col transition-transform duration-200 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex items-center gap-2.5 px-6 py-6">
          <ScaleEmblem size="sm" />
          <span className="font-display font-extrabold tracking-[0.1em] text-[13px] text-text-hi leading-tight">
            AI LEGAL
            <br />
            ASSISTANT
          </span>
        </div>

        <nav className="flex-1 px-3 py-2 flex flex-col gap-1 overflow-y-auto">
          {NAV_ITEMS.map(({ label, path, icon: Icon }) => {
            const active = pathname === path
            return (
              <Link
                key={path}
                to={path}
                onClick={onClose}
                className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13.5px] font-medium transition ${
                  active
                    ? 'text-white'
                    : 'text-text-lo hover:text-text-hi hover:bg-white/[0.04]'
                }`}
                style={
                  active
                    ? {
                        background:
                          'linear-gradient(90deg, rgba(79,124,255,0.9), rgba(108,92,231,0.9))',
                        boxShadow: '0 4px 14px rgba(79,124,255,0.35)',
                      }
                    : undefined
                }
              >
                <Icon active={active} />
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="px-3 pb-6 pt-2 border-t border-white/[0.06]">
          <button
            onClick={() => navigate('/login')}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13.5px] font-medium text-text-lo hover:text-risk-high hover:bg-risk-high/10 transition"
          >
            <LogoutIcon />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}

function iconProps(active) {
  return {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: active ? '#FFFFFF' : 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }
}

function GridIcon({ active }) {
  return (
    <svg {...iconProps(active)}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  )
}
function UploadIcon({ active }) {
  return (
    <svg {...iconProps(active)}>
      <path d="M12 16V4M12 4 7 9M12 4l5 5" />
      <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
    </svg>
  )
}
function ChartIcon({ active }) {
  return (
    <svg {...iconProps(active)}>
      <path d="M4 20V10M12 20V4M20 20v-7" />
    </svg>
  )
}
function ChatIcon({ active }) {
  return (
    <svg {...iconProps(active)}>
      <path d="M4 4h16v12H8l-4 4V4Z" />
    </svg>
  )
}
function DocIcon({ active }) {
  return (
    <svg {...iconProps(active)}>
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  )
}
function UserIcon({ active }) {
  return (
    <svg {...iconProps(active)}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c1.2-3.6 4-5.5 7-5.5s5.8 1.9 7 5.5" />
    </svg>
  )
}
function GearIcon({ active }) {
  return (
    <svg {...iconProps(active)}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 13a7.6 7.6 0 0 0 0-2l2-1.5-2-3.4-2.4 1a7.7 7.7 0 0 0-1.7-1L15 3.6h-4l-.3 2.5a7.7 7.7 0 0 0-1.7 1l-2.4-1-2 3.4L6.6 11a7.6 7.6 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a7.7 7.7 0 0 0 1.7 1l.3 2.5h4l.3-2.5a7.7 7.7 0 0 0 1.7-1l2.4 1 2-3.4-2-1.5Z" />
    </svg>
  )
}
function LogoutIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5M21 12H9" />
    </svg>
  )
}
