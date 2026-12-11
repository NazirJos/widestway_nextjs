import Link from 'next/link'
import { getBooks } from '@/lib/cms/queries'
import { deleteBookAction } from '@/lib/cms/actions'
import { EmptyState, ItemRow, PageHeader, SmallLink } from '@/components/admin/ui'
import { DeleteButton } from '@/components/admin/delete-button'

export const metadata = { title: 'Library · Admin' }

export default async function BooksPage() {
  const books = await getBooks()
  return (
    <div>
      <PageHeader
        title="Library"
        description="Manage the books in the library."
        actions={
          <Link
            href="/admin/books/new"
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
          >
            Add Book
          </Link>
        }
      />
      {books.length === 0 ? (
        <EmptyState message="No books yet. Add your first book." />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {books.map((book) => (
            <ItemRow
              key={book.id}
              title={book.title}
              subtitle={book.author ?? `Order ${book.sort_order}`}
              actions={
                <>
                  <SmallLink href={`/admin/books/${book.id}/edit`}>Edit</SmallLink>
                  <DeleteButton action={deleteBookAction.bind(null, book.id)} />
                </>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
