/**
 * Seed an admin user for the Widestway CMS.
 *
 * Usage:
 *   npm run seed:admin                # uses defaults below
 *   npm run seed:admin -- <email> <password> <name>
 *
 * Requires NEXT_PUBLIC_INSFORGE_URL, NEXT_PUBLIC_INSFORGE_ANON_KEY and
 * INSFORGE_API_KEY in .env.local (loaded via the npm script).
 */
import { createAdminClient } from '@insforge/sdk'

const EMAIL = process.argv[2] ?? 'admin@widestway.org.ng'
const PASSWORD = process.argv[3] ?? 'Password@123'
const NAME = process.argv[4] ?? 'Widestway Admin'

const client = createAdminClient({
  baseUrl: process.env.NEXT_PUBLIC_INSFORGE_URL,
  anonKey: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY,
  apiKey: process.env.INSFORGE_API_KEY,
})

function fail(msg) {
  console.error(`\nERROR: ${msg}`)
  process.exit(1)
}

console.log(`Seeding admin for ${EMAIL} ...`)

let userId = null

const { error: signUpError } = await client.auth.signUp({
  email: EMAIL,
  password: PASSWORD,
  name: NAME,
  autoConfirm: true,
})

if (signUpError) {
  if (!/already|exists|taken|registered/i.test(signUpError.message ?? '')) {
    fail(`Could not create user: ${signUpError.message}`)
  }
  console.log('User already exists, verifying credentials ...')
}

const { data: session, error: signInError } = await client.auth.signInWithPassword({
  email: EMAIL,
  password: PASSWORD,
})

if (signInError || !session?.user?.id) {
  fail(`Sign-in failed: ${signInError?.message ?? 'no user returned'}`)
}
userId = session.user.id

const { data: existing } = await client.database
  .from('admin_users')
  .select('id')
  .eq('user_id', userId)
  .maybeSingle()

if (existing?.id) {
  console.log(`OK: user is already an admin (user_id=${userId})`)
} else {
  const { error: insertError } = await client.database
    .from('admin_users')
    .insert([{ user_id: userId }])
  if (insertError) {
    console.log(`\nUser ${EMAIL} was created/verified (user_id=${userId}).`)
    console.log('Promote them with the InsForge CLI (bypasses RLS):')
    console.log(`\n  npx -y @insforge/cli db query "INSERT INTO public.admin_users (user_id) VALUES ('${userId}') ON CONFLICT (user_id) DO NOTHING;"`)
    console.log('\nThen sign in at /admin with the email and password.')
    process.exit(0)
  }
  console.log(`OK: admin created (user_id=${userId})`)
}

console.log(`\nDone. Sign in at /admin with ${EMAIL}.`)
