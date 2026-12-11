import { createAdminClient, createClient } from '@insforge/sdk'

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

export function getAnonClient() {
  return createClient({
    baseUrl: requireEnv('NEXT_PUBLIC_INSFORGE_URL'),
    anonKey: requireEnv('NEXT_PUBLIC_INSFORGE_ANON_KEY'),
  })
}

export function getAdminClient() {
  return createAdminClient({
    baseUrl: requireEnv('NEXT_PUBLIC_INSFORGE_URL'),
    apiKey: requireEnv('INSFORGE_API_KEY'),
  })
}
