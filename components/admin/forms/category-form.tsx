import { createCategoryAction, updateCategoryAction } from '@/lib/cms/actions'
import type { CategoryRow } from '@/lib/cms/types'
import { Card, Field, SubmitButton, inputCls, textareaCls } from '@/components/admin/ui'

export function CategoryForm({ category }: { category?: CategoryRow }) {
  const action = category ? updateCategoryAction : createCategoryAction
  return (
    <form action={action} className="space-y-6">
      {category && <input type="hidden" name="id" value={category.id} />}
      <Card className="space-y-5 p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Title *">
            <input name="title" required defaultValue={category?.title ?? ''} className={inputCls} />
          </Field>
          <Field label="Link">
            <input name="link" defaultValue={category?.link ?? ''} className={inputCls} placeholder="/library" />
          </Field>
        </div>
        <Field label="Description">
          <textarea name="description" defaultValue={category?.description ?? ''} className={textareaCls} rows={3} />
        </Field>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Image" hint="Upload a new image, or paste a URL below.">
            <input type="file" name="img" accept="image/*" className={inputCls} />
          </Field>
          <Field label="Image URL">
            <input name="imgUrl" defaultValue={category?.img_url ?? ''} className={inputCls} placeholder="https://…" />
          </Field>
        </div>
        <Field label="Sort Order">
          <input name="sortOrder" type="number" defaultValue={category?.sort_order ?? 1} className={inputCls} />
        </Field>
      </Card>
      <div className="flex justify-end">
        <SubmitButton>{category ? 'Save Changes' : 'Add Category'}</SubmitButton>
      </div>
    </form>
  )
}
