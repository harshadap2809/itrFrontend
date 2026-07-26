import React, { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'ala:profile:v1'
const ProfileContext = createContext(null)

const DEFAULTS = {
  fullName: 'Harshada Patil',
  email: 'harshada@email.com',
  phone: '+91 98765 43210',
  location: 'Pune, Maharashtra, India',
  role: 'Administrator',
  memberSince: 'May 2025',
}

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS
  } catch {
    return DEFAULTS
  }
}

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(loadPersisted)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
  }, [profile])

  function updateProfile(patch) {
    setProfile((prev) => ({ ...prev, ...patch }))
  }

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
}
