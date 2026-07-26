import React, { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'ala:settings:v1'
const SettingsContext = createContext(null)

const DEFAULTS = {
  notifications: true,
  autoAnalysis: true,
  language: 'English',
  theme: 'light', // 'light' | 'dark' | 'system'
}

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS
  } catch {
    return DEFAULTS
  }
}

function resolveIsDark(theme) {
  if (theme === 'dark') return true
  if (theme === 'light') return false
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(loadPersisted)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    document.documentElement.classList.toggle('dark', resolveIsDark(settings.theme))
  }, [settings])

  function updateSetting(key, value) {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <SettingsContext.Provider value={{ settings, updateSetting }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider')
  return ctx
}
