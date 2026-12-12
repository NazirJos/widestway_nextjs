# Deployment Guide

Widestway is a Next.js (App Router) application with an InsForge backend (Postgres, auth, storage, file serving). The CMS and public site are the same codebase; all content is stored in InsForge and rendered via `lib/cms/queries.ts`.

## 1. Environment variables

All of these are required. `.env.local` holds local-development values and is **never** committed.

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_INSFORGE_URL` | build + runtime | InsForge API base, e.g. `https://gmrnr877.eu-central.insforge.app` |
| `NEXT_PUBLIC_INSFORGE_ANON_KEY` | build + runtime | Public anon key (read-only via RLS) |
| `INSFORGE_API_KEY` | server only | Admin client used by CMS server actions and `isAdmin` checks |
| `NEXT_PUBLIC_APP_URL` | build + runtime | Canonical site URL. **Production must be `https://widestway.org.ng`** — drives `metadataBase`, sitemap, robots |

Notes:

- `NEXT_PUBLIC_*` vars are inlined at build time on the server; they must be present during the build.
- `INSFORGE_API_KEY` is a secret. Set it in the host's environment (never inline it into client code, never commit it).
- The anon key only grants reads. Writes are blocked by row-level security (verified: `new row violates row-level security policy`), so exposing it publicly is safe.

## 2. Build locally first

```bash
npm ci
npx tsc --noEmit
npm run lint
npm run build
```

`npm run build` must pass before deploying (it prerenders `/schools/[slug]` via `generateStaticParams` and reads CMS data at build time).

## 3. Deploy to InsForge hosting (Vercel-backed)

InsForge can build and host the project directly from the source directory.

### 3a. Set persistent environment variables

```bash
npx -y @insforge/cli deployments env set NEXT_PUBLIC_INSFORGE_URL https://gmrnr877.eu-central.insforge.app
npx -y @insforge/cli deployments env set NEXT_PUBLIC_INSFORGE_ANON_KEY anon_...
npx -y @insforge/cli deployments env set NEXT_PUBLIC_APP_URL https://widestway.org.ng
npx -y @insforge/cli deployments env set INSFORGE_API_KEY ik_...

# verify
npx -y @insforge/cli deployments env list
```

### 3b. Deploy the source directory

```bash
npx -y @insforge/cli deployments deploy .
```

The CLI excludes `node_modules/`, `.git/`, `.next/`, `.env*`, `.insforge/` automatically and runs the Next.js build server-side. Track progress with `npx -y @insforge/cli deployments status <id>`. A live URL is returned when the deployment is `READY`.

Alternatively pass env inline on a one-off deploy:

```bash
npx -y @insforge/cli deployments deploy . --env '{"NEXT_PUBLIC_INSFORGE_URL":"https://gmrnr877.eu-central.insforge.app","NEXT_PUBLIC_INSFORGE_ANON_KEY":"anon_...","NEXT_PUBLIC_APP_URL":"https://widestway.org.ng","INSFORGE_API_KEY":"ik_..."}'
```

## 4. Deploy to Vercel directly

1. Push the repo to GitHub and import it into Vercel.
2. Set the same four env vars in the project settings (see table above).
3. Next.js is auto-detected; Framework Preset = Next.js, build command `npm run build`, output `standalone` is not required.
4. Deploy. The site uses a Next.js `proxy.ts` (middleware) for session refresh — it works on Vercel's edge runtime.

## 5. Deploy to cPanel

The InsForge/Vercel instructions above do **not** apply to cPanel. cPanel does not
build your Next.js app — it only runs a Node.js process you point it at. The
environment-variable table and the local build checklist in sections 1–2 still
apply; everything else below is cPanel-specific.

The repo ships a `server.js` custom server that cPanel uses as the application
startup file. It serves the production build (`.next/`) on `process.env.PORT`
(the port cPanel assigns).

### 5a. Prerequisites

- cPanel with **Node.js Selector** (Setup Node.js App). Node **20.9+** is required (Next 16).
- `widestway.org.ng` (or a subdomain) already pointed at the account, with **AutoSSL/HTTPS** enabled. The auth SDK sets `secure` cookies in production, which only work over HTTPS.
- SSH or Terminal access (or File Manager + a way to run `npm`).

### 5b. Upload the project

Upload the full project source (everything except `node_modules`, `.next`, `.git`, `.env*` — e.g. `widestway.zip` extracted into `~/widestway/`). Do **not** upload the `.next` build output or a `dist/`; cPanel must build it.

### 5c. Configure env vars

Create `~/widestway/.env.production` on the server (gitignored, so it is safe to create here):

```bash
NEXT_PUBLIC_INSFORGE_URL=https://gmrnr877.eu-central.insforge.app
NEXT_PUBLIC_INSFORGE_ANON_KEY=anon_...
NEXT_PUBLIC_APP_URL=https://widestway.org.ng
INSFORGE_API_KEY=ik_...
```

Next.js loads `.env.production` automatically for both `next build` and `next start`.
Alternatively (or additionally) set the same four keys under **cPanel → Setup Node.js App → Environment variables**.

### 5d. Create the Node.js app

In **Setup Node.js App** → **Create Application**:

| Setting | Value |
|---|---|
| Node.js version | 20.x or newer |
| Application root | `widestway` |
| Application startup file | `server.js` |
| Application URL | `https://widestway.org.ng` (or subdomain) |
| Application FQDN | the domain |

cPanel proxies the domain to the app's assigned port automatically — no `.htaccess` rewrite is needed.

### 5e. Install and build

In **Terminal** (from `~/widestway`):

```bash
npm ci
npm run build
```

Then restart the app: **cPanel → Setup Node.js App → your app → Restart**. (Repeat this
step after every code change; the startup file itself is only read at restart.)

### 5f. cPanel-specific gotchas

- **Uploads through the proxy**: server actions accept up to 15 MB bodies, but Apache/Nginx in front of the Node process may cap request sizes. If admin file uploads fail with `413 Request Entity Too Large`, raise `LimitRequestBody` (Apache) or `client_max_body_size` (Nginx) for the domain, or attach the domain via Nginx proxy (cPanel's "Application FQDN" routes through Nginx when available).
- **Session cookies over HTTPS**: ensure AutoSSL is active. Over plain HTTP, `secure` cookies are not sent and `/admin` login will loop back to the login page.
- **Long-lived process**: the app must stay running; cPanel restarts it on reboot/account. If the process dies, restart it from the Node.js App manager.
- **Server actions/streaming**: `server.js` uses the official `next({ dev: false })` handler, so App Router server actions, `proxy.ts` middleware, and streaming all work. `NODE_ENV` is treated as production unless explicitly set to `development`.
- **Storage/PDF/MP3 downloads**: links are served via `NEXT_PUBLIC_INSFORGE_URL` (signed CDN redirect) — they do **not** hit the cPanel server, so no bandwidth concerns on your hosting.

### 5g. CI/CD with GitHub Actions + cPanel Git

The pipeline is **pull-based**: cPanel Git Version Control owns a checkout of
this private repo, and `.cpanel.yml` builds it on the server. GitHub Actions
verifies the commit and then asks cPanel to pull + deploy through the cPanel API.
Building on the server (rather than committing `.next` through Git) keeps the
repository source-only and matches how cPanel's Node.js Selector runs apps.

One-time setup:

1. Create the app (section 5d) with Application root `widestway`, startup file
   `server.js`, and the same Node version as `.nvmrc` / `.cpanel.yml` (currently
   Node 24). Pick the version cPanel offers; the `NODEVENV` path in
   `.cpanel.yml` must match the directory cPanel created (e.g.
   `~/nodevenv/widestway/24`).
2. cPanel → **Git Version Control** → **Create** → *Clone a Repository*:
   - Clone URL: `git@github.com:nazirjos/widestway_nextjs.git`
   - Repository path: `repositories/widestway`
   - Branch: `master`
   - Copy the SSH public key cPanel shows and add it to GitHub → repo
     **Settings → Deploy keys** (read-only). (Or clone over HTTPS with a PAT.)
3. Edit the paths at the top of `.cpanel.yml` (`REPO`, `APP`, `NODEVENV`) and commit.
4. Create `~/widestway/.env.production` on the server (section 5c). Deploys
   exclude `.env*`, so it persists.
5. cPanel → **Manage API Tokens**: create a token with access to
   `VersionControl` and `VersionControlDeployment`.
6. GitHub → repo **Settings → Secrets and variables → Actions**:

| Secret | Example | Used by |
|---|---|---|
| `NEXT_PUBLIC_INSFORGE_URL` | `https://gmrnr877.eu-central.insforge.app` | CI build |
| `NEXT_PUBLIC_INSFORGE_ANON_KEY` | `anon_...` | CI build |
| `NEXT_PUBLIC_APP_URL` | `https://widestway.org.ng` | CI build |
| `INSFORGE_API_KEY` | `ik_...` | CI build |
| `CPANEL_HOST` | `server123.yourhost.com` | deploy |
| `CPANEL_USER` | `widestway` | deploy |
| `CPANEL_TOKEN` | API token | deploy |
| `CPANEL_REPO_ROOT` | `/home/widestway/repositories/widestway` | deploy |

What runs:

- `.github/workflows/ci.yml` — pull requests: install, typecheck, lint, build.
- `.github/workflows/deploy.yml` — push to `master` (and manual dispatch): the
  same checks, then `VersionControl/update` + `VersionControlDeployment/create`,
  which runs `.cpanel.yml` on the server (rsync → `npm ci` → `npm run build` →
  `touch tmp/restart.txt`).

If port `2083` is blocked externally, swap the API steps for SSH and call the
same UAPI modules from the shell:

```bash
ssh user@host "uapi --user=user VersionControl update repository_root=/home/user/repositories/widestway && uapi --user=user VersionControlDeployment create repository_root=/home/user/repositories/widestway"
```

## 6. First admin user

The CMS admin login supports both email OTP and email + password. Anyone who signs
in creates an account, but only users present in `admin_users` can access `/admin`.

Easiest path — create the user and get the CLI command in one step:

```bash
npm run seed:admin                       # defaults to admin@widestway.org.ng
npm run seed:admin -- user@example.com 'YourPass!123' 'Display Name'
```

The script creates the account via the InsForge API, signs in to confirm the
password, and prints the promotion command to run next.

Or do it manually. First create/confirm the user (e.g. via the login page with a
one-time code), then promote them via the CLI (replace the user UUID with the
account's id):

```bash
npx -y @insforge/cli db query "INSERT INTO public.admin_users (user_id) VALUES ('<uuid>') ON CONFLICT (user_id) DO NOTHING;"
```

`db query` runs directly on the database (bypasses RLS); `is_admin()` is a
SECURITY DEFINER function so no extra grants are needed. Note: the SDK's database
insert is RLS-blocked here — always use `db query` for this promotion.

## 7. Post-deploy checks

- [ ] `GET /` renders with CMS content (hero, categories, daily hint).
- [ ] `/schools`, `/schools/<slug>`, `/library`, `/media`, `/orphanage`, `/about`, `/contact-us` return 200.
- [ ] `/sitemap.xml` lists `/schools/<slug>` paths and the live domain; `/robots.txt` disallows `/admin`.
- [ ] `/admin` redirects to `/admin/login`; complete an OTP sign-in and confirm the dashboard loads.
- [ ] Edit a school in `/admin`; the public page updates (server actions call `updateTag('cms')` to invalidate cached queries).
- [ ] Upload a file (book cover / audio / PDF) in the admin and confirm the URL resolves (storage files are served via signed CDN redirect).

## 8. Operations

- **Backend schema/migrations**: applied through the InsForge CLI (`db migrations apply`). Current migrations live in `migrations/`.
- **Static content fallback**: if the backend is unreachable or empty, `lib/cms/queries.ts` falls back to the bundled static data in `lib/{schools,books,audio,hints,categories}.ts`.
- **Cache invalidation**: all CMS reads use `unstable_cache` tagged `cms`; every admin mutation calls `updateTag('cms')`. No ISR/`revalidate` intervals are needed.
- **File uploads**: uploaded to InsForge Storage buckets (`images`, `books`, `audio`, all public). Stored keys are tracked per row and deleted on replacement/deletion.
