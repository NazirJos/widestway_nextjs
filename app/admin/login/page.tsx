'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  requestOtp,
  verifyOtp,
  signInWithPassword,
} from '@/lib/cms/auth-actions'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'email' | 'code'>('email')
  const [method, setMethod] = useState<'code' | 'password'>('code')
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setMessage(null)
    startTransition(async () => {
      const result = await requestOtp(email.trim())
      if (result && 'error' in result && result.error) {
        setError(result.error)
        return
      }
      setStep('code')
      setMessage(`Sign-in code sent to ${email.trim()}.`)
    })
  }

  const handlePassword = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setMessage(null)
    startTransition(async () => {
      const result = await signInWithPassword(email.trim(), password)
      if (result && 'error' in result && result.error) {
        setError(result.error)
        return
      }
      router.push('/admin')
      router.refresh()
    })
  }

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    startTransition(async () => {
      const result = await verifyOtp(email.trim(), otp.trim())
      if (result && 'error' in result && result.error) {
        setError(result.error)
        return
      }
      router.push('/admin')
      router.refresh()
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-2xl font-black text-white shadow-lg shadow-emerald-500/30">
            W
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Widestway CMS</h1>
          <p className="mt-1 text-sm text-emerald-100/70">Sign in to manage site content</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
          {step === 'email' ? (
            <form onSubmit={method === 'password' ? handlePassword : handleSendCode} className="space-y-4">
              <div className="flex gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
                <button
                  type="button"
                  onClick={() => setMethod('code')}
                  className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                    method === 'code' ? 'bg-emerald-500 text-white' : 'text-emerald-100/70 hover:text-emerald-100'
                  }`}
                >
                  Email code
                </button>
                <button
                  type="button"
                  onClick={() => setMethod('password')}
                  className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                    method === 'password' ? 'bg-emerald-500 text-white' : 'text-emerald-100/70 hover:text-emerald-100'
                  }`}
                >
                  Password
                </button>
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-emerald-100/70">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-white/40 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>
              {method === 'password' && (
                <div>
                  <label htmlFor="password" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-emerald-100/70">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-white/40 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </div>
              )}
              <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-400 disabled:opacity-60"
              >
                {isPending
                  ? 'Signing in…'
                  : method === 'password'
                    ? 'Sign in'
                    : 'Send sign-in code'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-4">
              <div>
                <label htmlFor="otp" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-emerald-100/70">
                  6-digit code
                </label>
                <input
                  id="otp"
                  type="text"
                  required
                  inputMode="numeric"
                  maxLength={6}
                  pattern="[0-9]{6}"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  autoFocus
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-2xl tracking-[0.5em] text-white outline-none transition-all placeholder:text-white/20 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>
              <button
                type="submit"
                disabled={isPending || otp.length !== 6}
                className="w-full rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-400 disabled:opacity-60"
              >
                {isPending ? 'Signing in…' : 'Sign in'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('email')
                  setMessage(null)
                  setError(null)
                }}
                className="w-full text-center text-xs text-emerald-100/60 hover:text-emerald-100"
              >
                Use a different email
              </button>
            </form>
          )}

          {message && (
            <p className="mt-4 rounded-lg bg-emerald-500/10 px-3 py-2 text-center text-xs text-emerald-200">
              {message}
            </p>
          )}
          {error && (
            <p className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-center text-xs text-red-300">
              {error}
            </p>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-emerald-100/40">
          Authorized CMS users only. Signing in creates a new account on first use.
        </p>
      </div>
    </div>
  )
}
