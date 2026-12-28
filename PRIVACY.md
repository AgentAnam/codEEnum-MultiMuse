# Privacy — codEEnum Multi Muse

## Local data

- Account sessions (cookies/tokens for the accounts you sign in) stay on your device in isolated per-account storage, unless you enable a sync option you configure yourself (below).
- App logs and diagnostic exports stay on your device; nothing is uploaded automatically. Diagnostic exports strip cookies, tokens, keys, emails, phone numbers and local usernames. Share logs only if you choose to when reporting a bug, and check them first for account names or message text.
- Privacy PIN is stored only as an Argon2id salt+hash in `privacy-pin.json`; the PIN itself is never stored or sent anywhere. The PIN is an app-open gate only — it does **not** encrypt stored account/session data on disk.

## Browser extension companion (optional)

- The extension connects only to the local desktop app with a token you paste from the app settings; page content it reads for automation stays on your device and is sent only to the account/service you are using.
- It requests broad permissions because it automates signed-in provider pages: `cookies`, `debugger`, `declarativeNetRequest`, `webNavigation`, `sidePanel`, `tabs`, `activeTab`, `scripting`, `storage`, `alarms`, and host access to `http://*/*` + `https://*/*` (all sites). Only install it if you use the companion features, and review these permissions in your browser before enabling it.

## Sync (off unless you configure it)

- No sync runs by default and no codEEnum/upstream sync server is configured in this build.
- If you configure one yourself, the app can sync an encrypted bundle (Argon2id key derivation + AES-256-GCM; legacy PBKDF2-SHA256 bundles can still be opened) to a destination you choose: WebDAV, a generic HTTP endpoint, a Cloudflare Worker slot, a private GitHub Gist, or a self-hosted sync server. The destination then stores the encrypted bundle (ciphertext) plus connection metadata; whoever runs that destination can see that metadata, so use only endpoints you trust and a strong sync passphrase.
- Exported sync bundle files are encrypted the same way; keep the passphrase safe — it cannot be recovered.

## Updates, announcements, telemetry (this build)

- Updates are checked only against codEEnum GitHub releases: https://github.com/AgentAnam/codEEnum-MultiMuse/releases (beta prereleases are published there; the current beta is the newest prerelease on that page). Update downloads are accepted only from that repository's releases.
- No upstream announcement, sponsor, community, telemetry, or hot-update service is configured in this build: the compile-time server URL is empty in the GitHub Actions build, so those code paths have no server to contact. Telemetry also defaults to off.
