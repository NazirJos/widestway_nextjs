'use server'

import { cookies } from 'next/headers'
import { createAuthActions, createServerClient } from '@insforge/sdk/ssr'
import { requireAdmin } from './auth'

export interface ProfileData {
  name?: string | null
  avatar_url?: string | null
}

function parseProfile(profile: unknown): ProfileData {
  const p = (profile ?? {}) as Record<string, unknown>
  return {
    name: typeof p.name === 'string' && p.name.trim() ? p.name.trim() : null,
    avatar_url: typeof p.avatar_url === 'string' && p.avatar_url.trim() ? p.avatar_url.trim() : null,
  }
}

export async function getProfileData(): Promise<ProfileData> {
  const user = await requireAdmin()
  const auth = createServerClient({ cookies: await cookies() })
  const { data, error } = await auth.auth.getProfile(user.id)
  if (error || !data?.profile) return {}
  return parseProfile(data.profile)
}

export async function updateProfileAction(formData: FormData) {
  await requireAdmin()
  const rawName = formData.get('name')
  const rawAvatar = formData.get('avatarUrl')
  const auth = createServerClient({ cookies: await cookies() })
  const { error } = await auth.auth.setProfile({
    name: typeof rawName === 'string' && rawName.trim() ? rawName.trim() : undefined,
    avatar_url: typeof rawAvatar === 'string' && rawAvatar.trim() ? rawAvatar.trim() : undefined,
  })
  if (error) return { error: error.message ?? 'Could not update profile' }
  return { ok: true as const }
}

export async function requestPasswordChangeAction(formData: FormData) {
  const user = await requireAdmin()
  const email = user.email ?? ''
  if (!email) return { error: 'No email is attached to this account.' }

  const currentPassword = formData.get('currentPassword')
  const newPassword = formData.get('newPassword')
  if (typeof currentPassword !== 'string' || !currentPassword) {
    return { error: 'Enter your current password.' }
  }
  if (typeof newPassword !== 'string' || newPassword.length < 8) {
    return { error: 'New password must be at least 8 characters.' }
  }
  if (currentPassword === newPassword) {
    return { error: 'New password must be different from the current one.' }
  }

  const cookieStore = await cookies()
  const actions = createAuthActions({ cookies: cookieStore })
  const check = await actions.signInWithPassword({ email, password: currentPassword })
  if (check.error || !check.data?.user) {
    return { error: 'Current password is incorrect.' }
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'
  const auth = createServerClient({ cookies: cookieStore })
  const { error } = await auth.auth.sendResetPasswordEmail({
    email,
    redirectTo: `${appUrl}/admin/profile`,
  })
  if (error) return { error: error.message ?? 'Could not send a reset code.' }
  return { ok: true as const }
}

export async function completePasswordChangeAction(formData: FormData) {
  const user = await requireAdmin()
  const email = user.email ?? ''

  const rawOtp = formData.get('otp')
  const rawNewPassword = formData.get('newPassword')
  if (typeof rawOtp !== 'string' || !rawOtp.trim()) {
    return { error: 'Enter the 6-digit code.' }
  }
  if (typeof rawNewPassword !== 'string' || rawNewPassword.length < 8) {
    return { error: 'New password must be at least 8 characters.' }
  }

  const cookieStore = await cookies()
  const auth = createServerClient({ cookies: cookieStore })
  const exchange = await auth.auth.exchangeResetPasswordToken({ email, code: rawOtp.trim() })
  if (exchange.error || !exchange.data?.token) {
    return { error: exchange.error?.message ?? 'Invalid or expired code.' }
  }

  const reset = await auth.auth.resetPassword({ newPassword: rawNewPassword, otp: exchange.data.token })
  if (reset.error) {
    return { error: reset.error?.message ?? 'Could not update your password.' }
  }

  try {
    await createAuthActions({ cookies: cookieStore }).signOut()
  } catch {
    // session may already be invalidated by the password reset
  }
  return { ok: true as const }
}
