import { HintForm } from '@/components/admin/forms/hint-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'New Hint · Admin' }

export default function NewHintPage() {
  return (
    <div>
      <PageHeader title="Add Hint" description="Add a daily hint (day 1–31)." actions={<LinkButton href="/admin/hints">Back</LinkButton>} />
      <HintForm />
    </div>
  )
}
