# Privacy — codEEnum Multi Muse

## Local data

- Account sessions (cookies/tokens for the accounts you sign in) stay on your device in isolated per-account storage, unless you enable a sync option you configure yourself (below).
- App logs and diagnostic exports stay on your device; nothing is uploaded automatically. Diagnostic exports strip cookies, tokens, keys, emails, phone numbers and local usernames. Share logs only if you choose to when reporting a bug, and check them first for account names or message text.
- Privacy PIN is stored only as an Argon2id salt+hash in `privacy-pin.json`; the PIN itself is never stored or sent anywhere. The PIN is an app-open gate only — it does **not** encrypt stored account/session data on disk.

## Browser extension companion (optional)

- The extension connects only to the local desktop app with a token you paste from the app settings; page content it reads for automation stays on your device and is sent only to the account/service you are using.
- It requests broad permissions because it automates signed-in provider pages: `cookies`, `debugger`, `declarativeNetRequest`, `webNavigation`, `sidePanel`, `tabs`, `activeTab`, `scripting`, `storage`, `alarms`, and host access to `http://*/*` + `https://*/*` (all sites). Only install it if you use the companion features, and review these permissions in your browser before enabling it.

## codEEnum sync server — sync.codeenum.com (Google sign-in)

- Local use needs no codEEnum account. If you choose **Continue with Google**, the app opens Google in your browser through the codEEnum sync server at `https://sync.codeenum.com` (a Cloudflare Worker; source in `sync-server-cf/`).
- The server receives your Google **verified email address** from Google's ID token (after verifying its signature, audience, issuer, expiry and nonce), then creates or links a codEEnum sync account for that email and issues a device session to the app. The sign-in handoff to the app is a one-time poll token that expires after 10 minutes.
- Registration is first-user only by default (`first_only`): the first Google account creates the sync account; later Google accounts are rejected unless the server operator adds them to an allowlist.
- If you enable sync to this server, it stores your **encrypted** snapshot/blob (Argon2id key derivation + AES-256-GCM, encrypted on your device before upload) plus account metadata (account email/username, device/session records, timestamps and blob sizes) in a Cloudflare Durable Object. The operator can see that metadata, but not the contents of the encrypted snapshot without your sync passphrase. Keep the passphrase safe — it cannot be recovered.
- Google OAuth client secrets live only as Cloudflare Worker secrets on the server; they are never in the app. No Google password is seen by the app or the sync server.

## Other sync (off unless you configure it)

- Apart from the optional Google sign-in above, no sync runs by default.
- If you configure one yourself, the app can sync an encrypted bundle (Argon2id key derivation + AES-256-GCM; legacy PBKDF2-SHA256 bundles can still be opened) to a destination you choose: WebDAV, a generic HTTP endpoint, a Cloudflare Worker slot, a private GitHub Gist, or a self-hosted sync server. The destination then stores the encrypted bundle (ciphertext) plus connection metadata; whoever runs that destination can see that metadata, so use only endpoints you trust and a strong sync passphrase.
- Exported sync bundle files are encrypted the same way; keep the passphrase safe — it cannot be recovered.

## Updates, announcements, telemetry (this build)

- Updates are checked only against codEEnum GitHub releases: https://github.com/AgentAnam/codEEnum-MultiMuse/releases (beta prereleases are published there; the current beta is the newest prerelease on that page). Update downloads are accepted only from that repository's releases.
- Sponsors are hard-disabled in code: the app never fetches sponsor data, never stores a sponsor payload or cache, and never tracks sponsor impressions, regardless of sync-server configuration. No upstream community, telemetry, or hot-update service is used; telemetry defaults to off.
