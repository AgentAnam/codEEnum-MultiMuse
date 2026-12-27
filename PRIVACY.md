# Privacy — codEEnum Multi Muse

- Account sessions (cookies/tokens for the accounts you sign in) stay on your device in isolated per-account storage, unless you enable a sync option you configure yourself.
- The browser extension companion connects only to the local desktop app with a token you paste from the app settings; page content it reads for automation stays on your device and is sent only to the account/service you are using.
- App logs stay on your device; nothing is uploaded automatically. Share logs only if you choose to when reporting a bug, and check them first for account names or message text.
- Privacy PIN is stored only as an Argon2id salt+hash in `privacy-pin.json`; the PIN itself is never stored or sent anywhere.
- No upstream announcement, sponsor, community, telemetry, or hot-update service is configured in this build.
- Updates are checked only against codEEnum GitHub releases (none published yet).
- Sync bundles you export are encrypted with Argon2id + AES-256-GCM.
