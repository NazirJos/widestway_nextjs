import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createServerClient } from '@insforge/sdk/ssr'
import { getAdminClient } from './insforge'

export interface SessionUser {
  id: string
  email?: string | null
  name?: string | null
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const client = createServerClient({ cookies: await cookies() })
  const { data } = await client.auth.getCurrentUser()
  return (data?.user as SessionUser | undefined) ?? null
}

export async function isAdmin(userId: string | null | undefined) {
  if (!userId) return false
  const admin = getAdminClient()
  const { data, error } = await admin.database
    .from('admin_users')
    .select('id')
    .eq('user_id', userId)
    .maybeSingle()
  return !error && !!data
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await getSessionUser()
  if (!user) redirect('/admin/login')
  const ok = await isAdmin(user.id)
  if (!ok) redirect('/admin/login?error=unauthorized')
  return user
}
