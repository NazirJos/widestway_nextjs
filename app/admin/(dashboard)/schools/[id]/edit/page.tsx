import { notFound } from 'next/navigation'
import { getSchools } from '@/lib/cms/queries'
import { SchoolForm } from '@/components/admin/forms/school-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'Edit School · Admin' }

export default async function EditSchoolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const schools = await getSchools()
  const school = schools.find((s) => s.id === id)
  if (!school) notFound()
  return (
    <div>
      <PageHeader
        title={`Edit: ${school.title}`}
        actions={<LinkButton href="/admin/schools">Back</LinkButton>}
      />
      <SchoolForm school={school} />
    </div>
  )
}
