import { BookForm } from '@/components/admin/forms/book-form'
import { LinkButton, PageHeader } from '@/components/admin/ui'

export const metadata = { title: 'New Book · Admin' }

export default function NewBookPage() {
  return (
    <div>
      <PageHeader title="Add Book" description="Add a new book to the library." actions={<LinkButton href="/admin/books">Back</LinkButton>} />
      <BookForm />
    </div>
  )
}
