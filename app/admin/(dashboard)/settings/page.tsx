import {
  updateAboutAction,
  updateCategoriesEyebrowAction,
  updateContactAction,
  updateHeroAction,
  updateOrphanageAction,
  updateVideoAction,
  updateWelcomeAction,
} from '@/lib/cms/actions'
import { getSiteContent } from '@/lib/cms/queries'
import { Card, Field, PageHeader, SubmitButton, inputCls, textareaCls } from '@/components/admin/ui'

export const metadata = { title: 'Settings · Admin' }

function s(value: Record<string, unknown> | undefined, key: string): string {
  const v = value?.[key]
  return typeof v === 'string' ? v : ''
}

function list(value: Record<string, unknown> | undefined, key: string): string {
  const v = value?.[key]
  if (Array.isArray(v)) {
    return v.filter((item) => typeof item === 'string').join('\n')
  }
  return ''
}

function featuresText(value: Record<string, unknown> | undefined): string {
  const v = value?.features
  if (!Array.isArray(v)) return ''
  return v
    .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
    .map((item) => [s(item, 'title'), s(item, 'desc')].join('||'))
    .join('\n')
}

function statsText(value: Record<string, unknown> | undefined): string {
  const v = value?.stats
  if (!Array.isArray(v)) return ''
  return v
    .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
    .map((item) => [s(item, 'value'), s(item, 'suffix'), s(item, 'label')].join('||'))
    .join('\n')
}

function channelsText(value: Record<string, unknown> | undefined): string {
  const v = value?.channels
  if (!Array.isArray(v)) return ''
  return v
    .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
    .map((item) => [s(item, 'label'), s(item, 'value'), s(item, 'href')].join('||'))
    .join('\n')
}

function SectionCard({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div id={id} className="scroll-mt-24">
      <Card className="p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold tracking-tight">{title}</h2>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>
        {children}
      </Card>
    </div>
  )
}

export default async function SettingsPage() {
  const [hero, welcome, categoriesEyebrow, video, orphanage, about, contact] = await Promise.all([
    getSiteContent('hero'),
    getSiteContent('welcome'),
    getSiteContent('categories_eyebrow'),
    getSiteContent('video'),
    getSiteContent('orphanage'),
    getSiteContent('about'),
    getSiteContent('contact'),
  ])

  const heroV = hero?.value
  const welcomeV = welcome?.value
  const catV = categoriesEyebrow?.value
  const videoV = video?.value
  const orphanageV = orphanage?.value
  const aboutV = about?.value
  const contactV = contact?.value

  return (
    <div>
      <PageHeader title="Settings" description="Edit the content shown across the public site." />
      <div className="space-y-8">
        <SectionCard id="hero" title="Hero" description="Homepage hero slideshow, badge, headline and tagline.">
          <form action={updateHeroAction} className="space-y-5">
            <Field label="Slides" hint="One image URL per line. Uploaded images are added to this list.">
              <textarea name="slides" defaultValue={list(heroV, 'slides')} className={textareaCls} rows={3} />
            </Field>
            <Field label="Upload slide images" hint="Select one or more images — they are added after the URLs above.">
              <input type="file" name="slidesFiles" accept="image/*" multiple className={inputCls} />
            </Field>
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Badge">
                <input name="badge" defaultValue={s(heroV, 'badge')} className={inputCls} />
              </Field>
              <div className="grid grid-cols-2 gap-5">
                <Field label="Title Line 1">
                  <input name="titleLine1" defaultValue={s(heroV, 'titleLine1')} className={inputCls} />
                </Field>
                <Field label="Title Line 2">
                  <input name="titleLine2" defaultValue={s(heroV, 'titleLine2')} className={inputCls} />
                </Field>
              </div>
            </div>
            <Field label="Tagline">
              <textarea name="tagline" defaultValue={s(heroV, 'tagline')} className={textareaCls} rows={2} />
            </Field>
            <div className="flex justify-end">
              <SubmitButton>Save Hero</SubmitButton>
            </div>
          </form>
        </SectionCard>

        <SectionCard id="welcome" title="Welcome" description="The welcome section below the hero.">
          <form action={updateWelcomeAction} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Eyebrow">
                <input name="eyebrow" defaultValue={s(welcomeV, 'eyebrow')} className={inputCls} />
              </Field>
              <Field label="Title">
                <input name="title" defaultValue={s(welcomeV, 'title')} className={inputCls} />
              </Field>
            </div>
            <Field label="Body">
              <textarea name="body" defaultValue={s(welcomeV, 'body')} className={textareaCls} rows={6} />
            </Field>
            <div className="flex justify-end">
              <SubmitButton>Save Welcome</SubmitButton>
            </div>
          </form>
        </SectionCard>

        <SectionCard id="categories-eyebrow" title="Categories Eyebrow" description="Heading above the category cards.">
          <form action={updateCategoriesEyebrowAction} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Eyebrow">
                <input name="eyebrow" defaultValue={s(catV, 'eyebrow')} className={inputCls} />
              </Field>
              <Field label="Title">
                <input name="title" defaultValue={s(catV, 'title')} className={inputCls} />
              </Field>
            </div>
            <div className="flex justify-end">
              <SubmitButton>Save</SubmitButton>
            </div>
          </form>
        </SectionCard>

        <SectionCard id="video" title="Video Section" description="The embedded video section on the homepage.">
          <form action={updateVideoAction} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Eyebrow">
                <input name="eyebrow" defaultValue={s(videoV, 'eyebrow')} className={inputCls} />
              </Field>
              <Field label="Title">
                <input name="title" defaultValue={s(videoV, 'title')} className={inputCls} />
              </Field>
            </div>
            <Field label="Body">
              <textarea name="body" defaultValue={s(videoV, 'body')} className={textareaCls} rows={3} />
            </Field>
            <Field label="Embed URL">
              <input name="embedUrl" defaultValue={s(videoV, 'embedUrl')} className={inputCls} placeholder="https://www.youtube.com/embed/…" />
            </Field>
            <div className="flex justify-end">
              <SubmitButton>Save Video</SubmitButton>
            </div>
          </form>
        </SectionCard>

        <SectionCard id="orphanage" title="Orphanage" description="Donation banner on the orphanage page.">
          <form action={updateOrphanageAction} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Eyebrow">
                <input name="eyebrow" defaultValue={s(orphanageV, 'eyebrow')} className={inputCls} />
              </Field>
              <Field label="Support Title">
                <input name="supportTitle" defaultValue={s(orphanageV, 'supportTitle')} className={inputCls} />
              </Field>
              <Field label="Donation Title">
                <input name="donationTitle" defaultValue={s(orphanageV, 'donationTitle')} className={inputCls} />
              </Field>
            </div>
            <Field label="Donation Body">
              <textarea name="donationBody" defaultValue={s(orphanageV, 'donationBody')} className={textareaCls} rows={3} />
            </Field>
            <div className="flex justify-end">
              <SubmitButton>Save Orphanage</SubmitButton>
            </div>
          </form>
        </SectionCard>

        <SectionCard
          id="about"
          title="About"
          description="About page content. Features use the format title || description, one per line."
        >
          <form action={updateAboutAction} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Eyebrow">
                <input name="eyebrow" defaultValue={s(aboutV, 'eyebrow')} className={inputCls} />
              </Field>
              <Field label="Heading">
                <input name="heading" defaultValue={s(aboutV, 'heading')} className={inputCls} />
              </Field>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Image" hint="Upload a new image, or paste a URL below.">
                <input type="file" name="imageFile" accept="image/*" className={inputCls} />
              </Field>
              <Field label="Image URL">
                <input name="image" defaultValue={s(aboutV, 'image')} className={inputCls} placeholder="https://…" />
              </Field>
            </div>
            <Field label="Paragraphs" hint="One paragraph per line.">
              <textarea name="paragraphs" defaultValue={list(aboutV, 'paragraphs')} className={textareaCls} rows={4} />
            </Field>
            <Field label="Features" hint="Format: Title || Description, one per line.">
              <textarea name="features" defaultValue={featuresText(aboutV)} className={textareaCls} rows={4} />
            </Field>
            <Field label="Stats" hint="Format: Value || Suffix || Label, one per line.">
              <textarea name="stats" defaultValue={statsText(aboutV)} className={textareaCls} rows={3} />
            </Field>
            <div className="flex justify-end">
              <SubmitButton>Save About</SubmitButton>
            </div>
          </form>
        </SectionCard>

        <SectionCard
          id="contact"
          title="Contact"
          description="Contact page content. Channels use the format label || value || href, one per line."
        >
          <form action={updateContactAction} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Heading">
                <input name="heading" defaultValue={s(contactV, 'heading')} className={inputCls} />
              </Field>
              <Field label="Subtitle">
                <input name="subtitle" defaultValue={s(contactV, 'subtitle')} className={inputCls} />
              </Field>
            </div>
            <Field label="Map Embed URL">
              <input name="mapEmbed" defaultValue={s(contactV, 'mapEmbed')} className={inputCls} placeholder="https://www.google.com/maps/embed?…" />
            </Field>
            <Field label="Formspree Action">
              <input name="formspreeAction" defaultValue={s(contactV, 'formspreeAction')} className={inputCls} placeholder="https://formspree.io/f/…" />
            </Field>
            <Field label="Channels" hint="Format: Label || Value || Href, one per line.">
              <textarea name="channels" defaultValue={channelsText(contactV)} className={textareaCls} rows={4} />
            </Field>
            <div className="flex justify-end">
              <SubmitButton>Save Contact</SubmitButton>
            </div>
          </form>
        </SectionCard>
      </div>
    </div>
  )
}
