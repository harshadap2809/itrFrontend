import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ScaleEmblem from '../components/ScaleEmblem.jsx'

export default function Splash() {
  const navigate = useNavigate()

  useEffect(() => {
    const t = setTimeout(() => navigate('/login'), 2600)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="app-stage flex items-center justify-center">
      <div className="star-field" />
      <div className="contours" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="mb-9">
          <ScaleEmblem size="lg" />
        </div>

        <h1 className="font-display font-extrabold text-[28px] sm:text-[30px] tracking-[0.16em] text-text-hi drop-shadow-[0_0_26px_rgba(120,150,255,0.35)] mb-3">
          AI LEGAL ASSISTANT
        </h1>

        <p className="text-text-lo text-[14.5px] leading-relaxed max-w-[260px] mb-11">
          AI‑Powered Legal Document
          <br />
          Analysis &amp; Assistant
        </p>

        <div className="flex items-center gap-1.5 text-xs tracking-wider text-text-lo mb-2.5">
          <span>Loading</span>
          <span className="flex">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="opacity-0"
                style={{
                  animation: 'blink-dot 1.4s infinite',
                  animationDelay: `${i * 0.2}s`,
                }}
              >
                .
              </span>
            ))}
          </span>
        </div>

        <div className="relative w-[180px] h-1 rounded-full bg-white/[0.08] overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg, #4F7CFF, #5CE1FF)',
              boxShadow: '0 0 12px rgba(92,225,255,0.6)',
              animation: 'load-bar 1.8s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      <div className="absolute bottom-6 z-10 text-[10.5px] tracking-[0.14em] text-text-faint">
        SECURE · PRIVATE · AI‑POWERED
      </div>
    </div>
  )
}
