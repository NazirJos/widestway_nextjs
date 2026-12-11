'use server'

import { cookies } from 'next/headers'
import { createAuthActions } from '@insforge/sdk/ssr'
import { isAdmin } from './auth'

export async function requestOtp(email: string) {
  const auth = createAuthActions({ cookies: await cookies() })
  const { error } = await auth.signInWithOtp({ email })
  if (error) return { error: error.message ?? 'Could not send sign-in code' }
  return { ok: true as const }
}

export async function verifyOtp(email: string, otp: string) {
  const auth = createAuthActions({ cookies: await cookies() })
  const { data, error } = await auth.verifyOtp({ email, otp })
  if (error || !data?.user) {
    return { error: error?.message ?? 'Invalid or expired code' }
  }
  const ok = await isAdmin(data.user.id)
  if (!ok) {
    await auth.signOut()
    return { error: 'This account is not authorized to access the CMS.' }
  }
  return { ok: true as const }
}

export async function signInWithPassword(email: string, password: string) {
  const auth = createAuthActions({ cookies: await cookies() })
  const { data, error } = await auth.signInWithPassword({ email, password })
  if (error || !data?.user) {
    return { error: error?.message ?? 'Invalid email or password' }
  }
  const ok = await isAdmin(data.user.id)
  if (!ok) {
    await auth.signOut()
    return { error: 'This account is not authorized to access the CMS.' }
  }
  return { ok: true as const }
}

export async function signOutAdmin() {
  const auth = createAuthActions({ cookies: await cookies() })
  await auth.signOut()
}
