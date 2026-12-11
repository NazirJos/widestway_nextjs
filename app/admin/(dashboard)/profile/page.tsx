import { requireAdmin } from '@/lib/cms/auth'
import { getProfileData } from '@/lib/cms/profile-actions'
import { Card, PageHeader } from '@/components/admin/ui'
import { ProfileForm } from '@/components/admin/profile-form'
import { PasswordForm } from '@/components/admin/password-form'

export const metadata = { title: 'Profile · Admin' }

export default async function ProfilePage() {
  const user = await requireAdmin()
  const profile = await getProfileData()

  return (
    <div className="max-w-3xl">
      <PageHeader
        title="Profile"
        description="Manage your account details and sign-in credentials."
      />
      <div className="space-y-8">
        <Card className="p-6">
          <div className="mb-5">
            <h2 className="text-lg font-bold tracking-tight">Account</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Your email is fixed as the sign-in identifier. Name and avatar show in the sidebar.
            </p>
          </div>
          <ProfileForm
            name={profile.name ?? ''}
            avatarUrl={profile.avatar_url ?? ''}
            email={user.email ?? ''}
          />
        </Card>

        <Card className="p-6">
          <div className="mb-5">
            <h2 className="text-lg font-bold tracking-tight">Change password</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Verify your current password, then confirm the change with a code we email to you.
            </p>
          </div>
          <PasswordForm email={user.email ?? ''} />
        </Card>
      </div>
    </div>
  )
}
