import { requireAdmin } from '@/lib/cms/auth'
import { getProfileData } from '@/lib/cms/profile-actions'
import { AdminSidebar } from '@/components/admin/sidebar'

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await requireAdmin()
  const profile = await getProfileData()

  return (
    <div className="flex min-h-screen bg-muted">
      <AdminSidebar email={user.email ?? 'admin'} name={profile.name ?? undefined} />
      <main className="flex-1 overflow-x-hidden p-6 md:p-8">{children}</main>
    </div>
  )
}
