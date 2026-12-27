# Changelog

## 1.0.0-beta.2 — 2026-12-27

- **CE Hub** dashboard: account/provider/category/group-chat counts, accounts grouped by category, click to open/switch.
- **Categories**: filter by category in CE Hub and Chats (All / each category / Uncategorized / Manage).
- **Broadcast**: Settings → 1-Click Broadcast, one prompt to all or one channel's signed-in accounts.
- **Compare**: Settings → Compare, one prompt to 2+ selected accounts, side-by-side replies with status/Refresh.
- **Privacy PIN**: optional app-open lock, 4–12 digits, Argon2id hash only, 5 failures = 60s lockout, no PIN recovery (see README).
- Fixed remaining codEEnum branding: tray, NSIS install directory, browser extension strings/icons, community links, WebDAV placeholder.
- Removed upstream app logo.
- Windows x64 NSIS exe; Android arm64 debug APK, minSdk 24 (Android 7.0+). SHA-256 checksums are printed in the GitHub Actions workflow log only.
- No GitHub Release published yet (0 releases); builds are Actions artifacts.

## 1.0.0-beta.1 — 2026-12-27

- First codEEnum Multi Muse beta: English UI, Argon2id + AES-256-GCM sync bundles, Windows exe and Android APK via GitHub Actions.
