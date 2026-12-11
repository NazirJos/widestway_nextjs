import { notFound } from 'next/navigation'
import { getDailyHints } from '@/lib/cms/queries'
import { HintForm } from '@/components/admin/forms/hint-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'Edit Hint · Admin' }

export default async function EditHintPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const hints = await getDailyHints()
  const hint = hints.find((h) => h.id === id)
  if (!hint) notFound()
  return (
    <div>
      <PageHeader title={`Edit: Day ${hint.day}`} actions={<LinkButton href="/admin/hints">Back</LinkButton>} />
      <HintForm hint={hint} />
    </div>
  )
}
