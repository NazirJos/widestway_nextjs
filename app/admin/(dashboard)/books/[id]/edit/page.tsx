import { notFound } from 'next/navigation'
import { getBooks } from '@/lib/cms/queries'
import { BookForm } from '@/components/admin/forms/book-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'Edit Book · Admin' }

export default async function EditBookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const books = await getBooks()
  const book = books.find((b) => b.id === id)
  if (!book) notFound()
  return (
    <div>
      <PageHeader title={`Edit: ${book.title}`} actions={<LinkButton href="/admin/books">Back</LinkButton>} />
      <BookForm book={book} />
    </div>
  )
}
