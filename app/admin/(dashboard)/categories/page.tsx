import Link from 'next/link'
import { getCategories } from '@/lib/cms/queries'
import { deleteCategoryAction } from '@/lib/cms/actions'
import { EmptyState, ItemRow, PageHeader, SmallLink } from '@/components/admin/ui'
import { DeleteButton } from '@/components/admin/delete-button'

export const metadata = { title: 'Categories · Admin' }

export default async function CategoriesPage() {
  const categories = await getCategories()
  return (
    <div>
      <PageHeader
        title="Categories"
        description="The category cards shown on the homepage."
        actions={
          <Link
            href="/admin/categories/new"
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
          >
            Add Category
          </Link>
        }
      />
      {categories.length === 0 ? (
        <EmptyState message="No categories yet. Add your first category." />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {categories.map((category) => (
            <ItemRow
              key={category.id}
              title={category.title}
              subtitle={category.link ?? `Order ${category.sort_order}`}
              actions={
                <>
                  <SmallLink href={`/admin/categories/${category.id}/edit`}>Edit</SmallLink>
                  <DeleteButton action={deleteCategoryAction.bind(null, category.id)} />
                </>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
