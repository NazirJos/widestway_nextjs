import { createSchoolAction, updateSchoolAction } from '@/lib/cms/actions'
import type { SchoolRow } from '@/lib/cms/types'
import { Card, Field, SubmitButton, inputCls, textareaCls } from '@/components/admin/ui'

export function SchoolForm({ school }: { school?: SchoolRow }) {
  const action = school ? updateSchoolAction : createSchoolAction
  return (
    <form action={action} className="space-y-6">
      {school && <input type="hidden" name="id" value={school.id} />}
      <Card className="space-y-5 p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Title *">
            <input name="title" required defaultValue={school?.title ?? ''} className={inputCls} />
          </Field>
          <Field label="Slug" hint="Leave blank to auto-generate from the title.">
            <input name="slug" defaultValue={school?.slug ?? ''} className={inputCls} placeholder="auto" />
          </Field>
        </div>
        <Field label="Description">
          <textarea name="description" defaultValue={school?.description ?? ''} className={textareaCls} rows={3} />
        </Field>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Image" hint="Upload a new image, or paste a URL below.">
            <input type="file" name="img" accept="image/*" className={inputCls} />
          </Field>
          <Field label="Image URL">
            <input name="imgUrl" defaultValue={school?.img_url ?? ''} className={inputCls} placeholder="https://…" />
          </Field>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <Field label="Established">
            <input name="established" defaultValue={school?.established ?? ''} className={inputCls} />
          </Field>
          <Field label="Motto">
            <input name="motto" defaultValue={school?.motto ?? ''} className={inputCls} />
          </Field>
          <Field label="Sort Order">
            <input name="sortOrder" type="number" defaultValue={school?.sort_order ?? 1} className={inputCls} />
          </Field>
        </div>
      </Card>

      <Card className="space-y-5 p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">About</h2>
        <Field label="Mission">
          <textarea name="mission" defaultValue={school?.mission ?? ''} className={textareaCls} rows={4} />
        </Field>
        <Field label="Vision">
          <textarea name="vision" defaultValue={school?.vision ?? ''} className={textareaCls} rows={4} />
        </Field>
      </Card>

      <Card className="space-y-5 p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Contact & Donations</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Address">
            <textarea name="address" defaultValue={school?.address ?? ''} className={textareaCls} rows={2} />
          </Field>
          <Field label="Phone">
            <input name="phone" defaultValue={school?.phone ?? ''} className={inputCls} />
          </Field>
          <Field label="Email">
            <input name="email" type="email" defaultValue={school?.email ?? ''} className={inputCls} />
          </Field>
          <div />
          <Field label="Account Name">
            <input name="acctName" defaultValue={school?.acct_name ?? ''} className={inputCls} />
          </Field>
          <Field label="Bank">
            <input name="bank" defaultValue={school?.bank ?? ''} className={inputCls} />
          </Field>
          <Field label="Account Number">
            <input name="acctNo" defaultValue={school?.acct_no ?? ''} className={inputCls} />
          </Field>
        </div>
        <label className="flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            name="isOrphanage"
            defaultChecked={school?.is_orphanage ?? false}
            className="h-4 w-4 rounded border-border accent-primary"
          />
          Mark as orphanage (shown on the Orphanage page)
        </label>
      </Card>

      <div className="flex justify-end">
        <SubmitButton>{school ? 'Save Changes' : 'Create School'}</SubmitButton>
      </div>
    </form>
  )
}
