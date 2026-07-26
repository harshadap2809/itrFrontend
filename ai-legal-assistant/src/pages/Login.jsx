import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import ScaleEmblem from '../components/ScaleEmblem.jsx'

export default function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // No backend wired yet — just move on to the dashboard.
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-bg-0">
      {/* ---------- left branding panel ---------- */}
      <div className="app-stage relative md:w-[46%] flex flex-col gap-10 px-8 sm:px-12 py-10 md:py-14 md:min-h-screen overflow-hidden">
        <div className="star-field" />
        <div className="contours" />

        <div className="relative z-10 flex items-center gap-3">
          <ScaleEmblem size="sm" />
          <span className="font-display font-extrabold tracking-[0.14em] text-sm text-text-hi">
            AI LEGAL
            <br />
            ASSISTANT
          </span>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="font-display font-extrabold text-3xl sm:text-[2.6rem] leading-[1.1] text-text-hi mb-4">
            Legal Intelligence
            <br />
            Powered by AI
          </h1>
          <p className="text-text-lo text-[15px] leading-relaxed max-w-sm">
            Upload a contract, judgment, or notice and get a plain‑English
            summary, risk score, and a chatbot that already knows what&apos;s
            in it — in under a minute.
          </p>
        </div>

        {/* feature list */}
        <div className="relative z-10 flex flex-col gap-5 max-w-md">
          <Feature
            icon={<BoltIcon />}
            title="Instant Summaries"
            desc="Turns 50‑page agreements into a clear case overview, key clauses, and final decision."
          />
          <Feature
            icon={<ShieldIcon />}
            title="Privacy First"
            desc="Aadhaar, PAN, and bank details are auto‑masked. Files are deleted right after analysis."
          />
          <Feature
            icon={<ChatIcon />}
            title="Ask, Don't Search"
            desc="Chat with your document — 'What's the penalty clause?' gets answered instantly."
          />
        </div>

        {/* stats strip */}
        <div className="relative z-10 flex items-center gap-8 max-w-md pt-1">
          <Stat value="10k+" label="Docs analyzed" />
          <span className="h-8 w-px bg-white/10" />
          <Stat value="92%" label="Avg. security score" />
          <span className="h-8 w-px bg-white/10" />
          <Stat value="3" label="Languages" />
        </div>

        {/* floating illustrative card */}
        <div className="hidden lg:block absolute right-[-40px] bottom-24 z-10 w-[230px] rotate-[-4deg]">
          <div className="rounded-xl2 border border-white/10 bg-white/[0.06] backdrop-blur-md p-4 shadow-glow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-medium text-text-hi/90 truncate pr-2">
                Partnership_Agreement.pdf
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-risk-medium/15 text-risk-medium font-semibold">
                Medium
              </span>
            </div>
            <div className="flex items-center gap-3 mb-3">
              <div className="relative w-11 h-11 shrink-0">
                <svg viewBox="0 0 36 36" className="w-11 h-11 -rotate-90">
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
                  <circle
                    cx="18" cy="18" r="15.5" fill="none"
                    stroke="#5CE1FF" strokeWidth="3" strokeLinecap="round"
                    strokeDasharray="97.4" strokeDashoffset="21.4"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-text-hi">
                  78%
                </span>
              </div>
              <div className="text-[11px] text-text-lo leading-snug">
                Risk score calculated.
                <br />6 clauses flagged.
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan" />
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-auto hidden md:flex items-center gap-6 text-[11px] tracking-wider text-text-faint">
          <span className="flex items-center gap-1.5">
            <DotIcon /> SECURE
          </span>
          <span className="flex items-center gap-1.5">
            <DotIcon /> FAST
          </span>
          <span className="flex items-center gap-1.5">
            <DotIcon /> RELIABLE
          </span>
        </div>
      </div>

      {/* ---------- right auth panel ---------- */}
      <div className="flex-1 flex items-center justify-center bg-[#F7F8FC] px-6 sm:px-12 py-12">
        <div className="w-full max-w-sm">
          <h2 className="font-display font-extrabold text-2xl text-slate-900 mb-1.5">
            Welcome Back
          </h2>
          <p className="text-slate-500 text-sm mb-1">
            Login to continue to your account
          </p>
          <p className="text-slate-400 text-xs mb-8">
            Your documents stay private — processed temporarily, never stored.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 text-slate-500 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-brand-blue focus:ring-brand-blue/30"
                />
                Remember Me
              </label>
              <a href="#" className="text-brand-blue font-medium hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg py-2.5 text-sm font-semibold text-white transition hover:brightness-110 active:brightness-95"
              style={{
                background: 'linear-gradient(90deg, #4F7CFF, #6C5CE7)',
                boxShadow: '0 8px 20px rgba(79,124,255,0.35)',
              }}
            >
              Login
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <span className="h-px flex-1 bg-slate-200" />
            <span className="text-[11px] tracking-wider text-slate-400">
              OR
            </span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="w-full flex items-center justify-center gap-2.5 rounded-lg border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <p className="text-center text-sm text-slate-500 mt-8">
            Don&apos;t have an account?{' '}
            <Link to="/login" className="text-brand-blue font-semibold hover:underline">
              Sign Up
            </Link>
          </p>

          <p className="text-center text-[11px] text-slate-400 mt-4 leading-relaxed">
            By continuing, you agree to our{' '}
            <a href="#" className="underline hover:text-slate-600">Terms of Service</a>{' '}
            and{' '}
            <a href="#" className="underline hover:text-slate-600">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  )
}

function Feature({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-3.5">
      <div className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center bg-white/[0.06] border border-white/10">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-text-hi mb-0.5">{title}</p>
        <p className="text-xs text-text-lo leading-relaxed max-w-[300px]">
          {desc}
        </p>
      </div>
    </div>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-display font-extrabold text-lg text-text-hi leading-none mb-1">
        {value}
      </p>
      <p className="text-[10.5px] text-text-lo leading-none">{label}</p>
    </div>
  )
}

function BoltIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5CE1FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9B5CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 4 6v6c0 5 3.4 8.7 8 9 4.6-.3 8-4 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4F7CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16v12H8l-4 4V4Z" />
      <path d="M8 9h8M8 12.5h5" />
    </svg>
  )
}

function DotIcon() {
  return (
    <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
      <circle cx="3" cy="3" r="3" fill="#5CE1FF" />
    </svg>
  )
}

function EyeIcon({ open }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.2A9.7 9.7 0 0 1 12 5c6.5 0 10 7 10 7a15.6 15.6 0 0 1-4.1 4.9M6.6 6.6C4 8.3 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 5.4-1.6" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l6-6C34 5.1 29.3 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.4-.1-2.4-.4-3.5Z"
      />
      <path
        fill="#FF3D00"
        d="m6.3 14.7 6.6 4.8C14.6 15.9 18.9 13 24 13c3.1 0 5.8 1.1 8 3l6-6C34 5.1 29.3 3 24 3 16.3 3 9.6 7.3 6.3 14.7Z"
      />
      <path
        fill="#4CAF50"
        d="M24 45c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.4-4.6 2.4-7.2 2.4-5.3 0-9.7-3.4-11.3-8.1l-6.5 5C9.5 40.6 16.2 45 24 45Z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.2 5.2C40.9 36.5 44 30.9 44 24c0-1.4-.1-2.4-.4-3.5Z"
      />
    </svg>
  )
}
