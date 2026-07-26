import React from 'react'

/**
 * Rotating glow-ring emblem with the scale-of-justice mark.
 * size="lg" -> splash screen hero
 * size="sm" -> sidebar / navbar logo
 */
export default function ScaleEmblem({ size = 'lg' }) {
  const dims = size === 'lg' ? 184 : 40
  const coreDims = size === 'lg' ? 120 : 28
  const iconDims = size === 'lg' ? 56 : 16
  const tickCount = 40

  const ticks = Array.from({ length: tickCount }, (_, i) => (
    <i
      key={i}
      className="absolute left-1/2 top-[3px] w-px h-[7px] bg-[rgba(170,190,255,0.5)]"
      style={{
        transformOrigin: `50% ${dims / 2 - 3}px`,
        transform: `rotate(${(360 / tickCount) * i}deg)`,
      }}
    />
  ))

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: dims, height: dims }}
    >
      {/* soft blurred halo */}
      <div
        className="absolute rounded-full opacity-55 blur-2xl"
        style={{
          inset: size === 'lg' ? -22 : -6,
          background:
            'conic-gradient(from 0deg, #5CE1FF, #4F7CFF, #9B5CFF, #5CE1FF)',
          animation: 'spin 7s linear infinite',
        }}
      />

      {/* rotating gradient ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          padding: 2,
          background:
            'conic-gradient(from 120deg, #5CE1FF, #4F7CFF 35%, #9B5CFF 65%, #5CE1FF 100%)',
          WebkitMask:
            'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          animation: 'spin 9s linear infinite',
        }}
      />

      {/* inner static ring */}
      <div
        className="absolute rounded-full border border-[rgba(150,175,255,0.28)]"
        style={{ inset: size === 'lg' ? 16 : 4 }}
      />

      {/* tick marks (large emblem only, keeps small one clean) */}
      {size === 'lg' && (
        <div
          className="absolute inset-0 rounded-full"
          style={{ animation: 'spin-reverse 40s linear infinite' }}
        >
          {ticks}
        </div>
      )}

      {/* pulsing core */}
      <div
        className="relative rounded-full flex items-center justify-center"
        style={{
          width: coreDims,
          height: coreDims,
          background:
            'radial-gradient(circle at 34% 28%, #1c2454, #0b0e26 72%)',
          animation: 'pulse-glow 3.2s ease-in-out infinite',
        }}
      >
        <svg
          width={iconDims}
          height={iconDims}
          viewBox="0 0 24 24"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <defs>
            <linearGradient id="scaleGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5CE1FF" />
              <stop offset="100%" stopColor="#9B5CFF" />
            </linearGradient>
          </defs>
          <g stroke="url(#scaleGrad)" strokeWidth="2.4">
            <line x1="12" y1="2" x2="12" y2="20" />
            <line x1="5" y1="6" x2="19" y2="6" />
            <path d="M5 6 L2 12 a3.2 3.2 0 0 0 6 0 Z" />
            <path d="M19 6 L16 12 a3.2 3.2 0 0 0 6 0 Z" />
            <line x1="8" y1="21" x2="16" y2="21" />
          </g>
        </svg>
      </div>
    </div>
  )
}
