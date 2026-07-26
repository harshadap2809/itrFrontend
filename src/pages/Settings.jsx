import React from 'react'
import AppShell from '../components/AppShell.jsx'
import { useSettings } from '../context/SettingsContext.jsx'

const THEMES = [
  { key: 'light', label: 'Light' },
  { key: 'dark', label: 'Dark' },
  { key: 'system', label: 'System' },
]

const LANGUAGES = ['English', 'Marathi', 'Hindi']

export default function Settings() {
  const { settings, updateSetting } = useSettings()

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="font-display font-extrabold text-2xl text-slate-900">
          Settings
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Manage your account preferences and application settings.
        </p>
      </div>

      <div className="bg-white rounded-xl2 border border-slate-100 shadow-sm p-6 max-w-2xl">
        <h2 className="font-display font-bold text-[15px] text-slate-900 mb-5">
          General Settings
        </h2>

        {/* theme */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-slate-600 mb-2.5">Theme</p>
          <div className="flex gap-2">
            {THEMES.map((t) => (
              <button
                key={t.key}
                onClick={() => updateSetting('theme', t.key)}
                className={`flex-1 text-sm font-medium rounded-lg border py-2.5 transition ${
                  settings.theme === t.key
                    ? 'border-brand-blue bg-brand-blue/5 text-brand-blue'
                    : 'border-slate-200 text-slate-500 hover:border-slate-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Dark mode applies across the whole app immediately — try it.
          </p>
        </div>

        {/* toggles */}
        <div className="flex flex-col divide-y divide-slate-100 border-t border-slate-100">
          <ToggleRow
            title="Enable email notifications"
            desc="Shows an unread indicator on the notification bell"
            checked={settings.notifications}
            onChange={(v) => updateSetting('notifications', v)}
          />
          <ToggleRow
            title="Auto-analyze after upload"
            desc="Off: uploads wait in a Ready state until you click Analyze Now"
            checked={settings.autoAnalysis}
            onChange={(v) => updateSetting('autoAnalysis', v)}
          />
        </div>

        {/* language */}
        <div className="mt-6">
          <label className="block text-xs font-semibold text-slate-600 mb-2">
            Default Language
          </label>
          <select
            value={settings.language}
            onChange={(e) => updateSetting('language', e.target.value)}
            className="w-full sm:w-64 rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <p className="text-[11px] text-slate-400 mt-2">
            Saved for when AI-generated summaries (backend) are available —
            detection and risk scoring already work in any language.
          </p>
        </div>
      </div>
    </AppShell>
  )
}

function ToggleRow({ title, desc, checked, onChange }) {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="pr-4">
        <p className="text-sm font-medium text-slate-800">{title}</p>
        <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full shrink-0 transition ${
          checked ? 'bg-brand-blue' : 'bg-slate-200'
        }`}
        aria-pressed={checked}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-[22px]' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  )
}
