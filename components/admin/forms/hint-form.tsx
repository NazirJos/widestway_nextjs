import { createHintAction, updateHintAction } from '@/lib/cms/actions'
import type { HintRow } from '@/lib/cms/types'
import { Card, Field, SubmitButton, inputCls, textareaCls } from '@/components/admin/ui'

export function HintForm({ hint }: { hint?: HintRow }) {
  const action = hint ? updateHintAction : createHintAction
  return (
    <form action={action} className="space-y-6">
      {hint && <input type="hidden" name="id" value={hint.id} />}
      <Card className="space-y-5 p-6">
        <Field label="Day (1–31) *">
          <input
            name="day"
            type="number"
            min={1}
            max={31}
            required
            defaultValue={hint?.day ?? 1}
            className={inputCls}
          />
        </Field>
        <Field label="Hint *">
          <textarea name="hint" required defaultValue={hint?.hint ?? ''} className={textareaCls} rows={4} />
        </Field>
      </Card>
      <div className="flex justify-end">
        <SubmitButton>{hint ? 'Save Changes' : 'Add Hint'}</SubmitButton>
      </div>
    </form>
  )
}
