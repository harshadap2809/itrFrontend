import React from 'react'
import AppShell from './AppShell.jsx'

export default function ComingSoon({ label }) {
  return (
    <AppShell>
      <div className="h-full min-h-[60vh] flex items-center justify-center">
        <div className="text-center px-6">
          <p className="text-slate-400 text-xs tracking-[0.2em] mb-3">
            NEXT UP
          </p>
          <h1 className="font-display font-bold text-2xl text-slate-800">
            {label}
          </h1>
          <p className="text-slate-400 text-sm mt-3">
            This page hasn&apos;t been built yet — we&apos;re making these one
            by one.
          </p>
        </div>
      </div>
    </AppShell>
  )
}
