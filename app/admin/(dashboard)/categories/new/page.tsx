import { CategoryForm } from '@/components/admin/forms/category-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'New Category · Admin' }

export default function NewCategoryPage() {
  return (
    <div>
      <PageHeader title="Add Category" description="Add a new homepage category card." actions={<LinkButton href="/admin/categories">Back</LinkButton>} />
      <CategoryForm />
    </div>
  )
}
