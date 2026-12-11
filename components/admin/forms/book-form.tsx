import { createBookAction, updateBookAction } from '@/lib/cms/actions'
import type { BookRow } from '@/lib/cms/types'
import { Card, Field, SubmitButton, inputCls } from '@/components/admin/ui'

export function BookForm({ book }: { book?: BookRow }) {
  const action = book ? updateBookAction : createBookAction
  return (
    <form action={action} className="space-y-6">
      {book && <input type="hidden" name="id" value={book.id} />}
      <Card className="space-y-5 p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Title *">
            <input name="title" required defaultValue={book?.title ?? ''} className={inputCls} />
          </Field>
          <Field label="Author">
            <input name="author" defaultValue={book?.author ?? ''} className={inputCls} />
          </Field>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Cover Image" hint="Upload a new cover, or paste a URL below.">
            <input type="file" name="cover" accept="image/*" className={inputCls} />
          </Field>
          <Field label="Cover URL">
            <input name="coverUrl" defaultValue={book?.cover_url ?? ''} className={inputCls} placeholder="https://…" />
          </Field>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="PDF File" hint="Upload a new PDF, or paste a URL below.">
            <input type="file" name="book" accept="application/pdf,.pdf" className={inputCls} />
          </Field>
          <Field label="Book URL">
            <input name="bookUrl" defaultValue={book?.book_url ?? ''} className={inputCls} placeholder="https://…" />
          </Field>
        </div>
        <Field label="Sort Order">
          <input name="sortOrder" type="number" defaultValue={book?.sort_order ?? 1} className={inputCls} />
        </Field>
      </Card>
      <div className="flex justify-end">
        <SubmitButton>{book ? 'Save Changes' : 'Add Book'}</SubmitButton>
      </div>
    </form>
  )
}
