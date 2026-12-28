# codEEnum Multi Muse sync server (Cloudflare Worker, free tier)

Sync account server for codEEnum Multi Muse at `https://sync.codeenum.com`.
Runs on the Cloudflare Workers free plan (100,000 requests/day) with a
SQLite Durable Object. No card, no server to maintain.

## Routes

- `GET /` and `GET /health` — health + `googleConfigured` flag
- `GET /auth/google/start?poll=<id>` — starts Google sign-in (app opens this
  in the system browser)
- `GET /auth/google/callback` — Google OAuth redirect URI; verifies the ID
  token (JWKS signature, audience, issuer, expiry, nonce, verified email),
  creates/links the sync account and a device session
- `GET /auth/google/poll?poll=<id>` — app polls once per sign-in; returns the
  session once, then deletes it (10-minute expiry)
- `/v1/auth/*`, `/v1/snapshot`, `/v1/events`, `/v1/ws`, `/v1/blobs/*` —
  username/password accounts and encrypted sync (existing protocol)

Google registration follows `ALLOW_REGISTER`: with `first_only`, the first
Google account becomes the owner account; later new Google accounts need
their email in `GOOGLE_ALLOWED_EMAILS` (or open registration). Existing
accounts can always sign in with Google. A Google-created account has an
unusable random password hash; use Google sign-in for it.

## Deploy (owner, one time)

```bash
cd sync-server-cf
npx wrangler login          # Cloudflare account that owns codeenum.com
npx wrangler deploy         # creates Worker + sync.codeenum.com DNS/SSL
curl https://sync.codeenum.com/health
```

## Google sign-in setup (owner, one time, free)

1. Google Cloud Console → create/select a project.
2. APIs & Services → OAuth consent screen → External, app name
   `codEEnum Multi Muse`, your support email. Add yourself as a test user
   while the app is in Testing, or publish it.
3. Credentials → Create credentials → OAuth client ID → Web application.
4. Authorized redirect URI, exactly:
   `https://sync.codeenum.com/auth/google/callback`
5. Set the secrets on the Worker (values are typed at the prompt, never
   committed, never sent in chat):

```bash
npx wrangler secret put GOOGLE_CLIENT_ID
npx wrangler secret put GOOGLE_CLIENT_SECRET
npx wrangler secret put SESSION_SECRET   # any long random string
```

6. Verify: `curl https://sync.codeenum.com/health` shows
   `"googleConfigured":true`, then use **Continue with Google** in the app.

Until step 5 is done the Worker still serves health/sync and Google
sign-in honestly reports "not configured yet" — there is no fake login.
