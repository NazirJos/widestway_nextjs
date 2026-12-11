import { notFound } from 'next/navigation'
import { getCategories } from '@/lib/cms/queries'
import { CategoryForm } from '@/components/admin/forms/category-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'Edit Category · Admin' }

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const categories = await getCategories()
  const category = categories.find((c) => c.id === id)
  if (!category) notFound()
  return (
    <div>
      <PageHeader title={`Edit: ${category.title}`} actions={<LinkButton href="/admin/categories">Back</LinkButton>} />
      <CategoryForm category={category} />
    </div>
  )
}
