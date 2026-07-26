import React, { useState } from 'react'
import AppShell from '../components/AppShell.jsx'
import { useProfile } from '../context/ProfileContext.jsx'
import { useDocuments } from '../context/DocumentsContext.jsx'

const FIELDS = [
  { key: 'fullName', label: 'Full Name', type: 'text' },
  { key: 'email', label: 'Email Address', type: 'email' },
  { key: 'phone', label: 'Phone Number', type: 'tel' },
  { key: 'location', label: 'Location', type: 'text' },
]

export default function Profile() {
  const { profile, updateProfile } = useProfile()
  const { documents } = useDocuments()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(profile)
  const [saved, setSaved] = useState(false)

  const initials = profile.fullName
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  function startEdit() {
    setDraft(profile)
    setSaved(false)
    setEditing(true)
  }

  function save(e) {
    e.preventDefault()
    updateProfile(draft)
    setEditing(false)
    setSaved(true)
  }

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="font-display font-extrabold text-2xl text-slate-900">
          Profile
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Manage your personal information and account settings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* identity card */}
        <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm p-6 flex flex-col items-center text-center h-fit">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4"
            style={{ background: 'linear-gradient(135deg, #4F7CFF, #9B5CFF)' }}
          >
            {initials}
          </div>
          <p className="font-display font-bold text-[15px] text-slate-900">
            {profile.fullName}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">{profile.email}</p>
          <span className="mt-3 text-[11px] font-semibold text-brand-blue bg-brand-blue/10 px-2.5 py-1 rounded-full">
            {profile.role}
          </span>
          <p className="text-[11px] text-slate-400 mt-3">
            Member since {profile.memberSince}
          </p>

          <div className="w-full border-t border-slate-100 mt-5 pt-5 grid grid-cols-2 gap-4">
            <div>
              <p className="font-display font-bold text-lg text-slate-800">
                {documents.length}
              </p>
              <p className="text-[10.5px] text-slate-400">Documents</p>
            </div>
            <div>
              <p className="font-display font-bold text-lg text-slate-800">
                {documents.filter((d) => d.status === 'done').length}
              </p>
              <p className="text-[10.5px] text-slate-400">Analyzed</p>
            </div>
          </div>
        </div>

        {/* editable info */}
        <div className="lg:col-span-2 bg-white rounded-xl2 border border-slate-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-bold text-[15px] text-slate-900">
              Personal Information
            </h2>
            {saved && !editing && (
              <span className="text-[11px] font-medium text-risk-low">Saved ✓</span>
            )}
          </div>

          <form onSubmit={save} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FIELDS.map((f) => (
              <div key={f.key}>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  disabled={!editing}
                  value={editing ? draft[f.key] : profile[f.key]}
                  onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.value }))}
                  className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition ${
                    editing
                      ? 'border-slate-200 bg-white text-slate-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15'
                      : 'border-slate-100 bg-slate-50 text-slate-500'
                  }`}
                />
              </div>
            ))}

            <div className="sm:col-span-2 flex items-center gap-3 pt-2">
              {editing ? (
                <>
                  <button
                    type="submit"
                    className="text-sm font-semibold text-white px-5 py-2.5 rounded-lg"
                    style={{ background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }}
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="text-sm font-medium text-slate-500 px-4 py-2.5"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={startEdit}
                  className="text-sm font-semibold text-white px-5 py-2.5 rounded-lg"
                  style={{ background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)' }}
                >
                  Edit Profile
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </AppShell>
  )
}
