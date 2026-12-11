import { SchoolForm } from '@/components/admin/forms/school-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'New School · Admin' }

export default function NewSchoolPage() {
  return (
    <div>
      <PageHeader
        title="Add School"
        description="Create a new school or orphanage profile."
        actions={<LinkButton href="/admin/schools">Back</LinkButton>}
      />
      <SchoolForm />
    </div>
  )
}
