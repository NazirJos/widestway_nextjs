import Link from 'next/link'
import { getSchools } from '@/lib/cms/queries'
import { deleteSchoolAction } from '@/lib/cms/actions'
import { EmptyState, ItemRow, PageHeader, SmallLink } from '@/components/admin/ui'
import { DeleteButton } from '@/components/admin/delete-button'

export const metadata = { title: 'Schools · Admin' }

export default async function SchoolsPage() {
  const schools = await getSchools()
  return (
    <div>
      <PageHeader
        title="Schools"
        description="Manage the schools and orphanage listed on the site."
        actions={
          <Link
            href="/admin/schools/new"
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
          >
            Add School
          </Link>
        }
      />
      {schools.length === 0 ? (
        <EmptyState message="No schools yet. Add your first school." />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {schools.map((school) => (
            <ItemRow
              key={school.id}
              title={school.title}
              subtitle={school.is_orphanage ? 'Orphanage' : `Order ${school.sort_order}`}
              actions={
                <>
                  <SmallLink href={`/admin/schools/${school.id}/edit`}>Edit</SmallLink>
                  <DeleteButton action={deleteSchoolAction.bind(null, school.id)} />
                </>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
