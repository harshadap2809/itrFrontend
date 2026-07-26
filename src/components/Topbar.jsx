import React from 'react'
import { Link } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext.jsx'
import { useProfile } from '../context/ProfileContext.jsx'

export default function Topbar({ onMenuClick = () => {} }) {
  const { settings } = useSettings()
  const { profile } = useProfile()
  const initials = profile.fullName
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 bg-surface-app/90 backdrop-blur border-b border-slate-200/70 px-4 sm:px-8 py-4">
      <button
        onClick={onMenuClick}
        className="md:hidden shrink-0 w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500"
        aria-label="Open menu"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>

      <div className="relative flex-1 max-w-md">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-3.8-3.8" />
          </svg>
        </span>
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
        />
      </div>

      <div className="ml-auto flex items-center gap-4">
        <button
          className="relative w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-700"
          aria-label="Notifications"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.7 21a2 2 0 0 1-3.4 0" />
          </svg>
          {settings.notifications && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-risk-high" />
          )}
        </button>

        <Link to="/profile" className="flex items-center gap-2.5 pl-1">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
            style={{ background: 'linear-gradient(135deg, #4F7CFF, #9B5CFF)' }}
          >
            {initials}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-[13px] font-semibold text-slate-800 leading-tight">
              {profile.fullName}
            </p>
            <p className="text-[11px] text-slate-400 leading-tight">{profile.role}</p>
          </div>
        </Link>
      </div>
    </header>
  )
}
