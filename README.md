# codEEnum Multi Muse

Infinite your information. Manage multiple Muse accounts in isolated sessions — Windows + Android, by codEEnum.

> Status: beta 1.0.0-beta.2 (2026-12-27). English UI. No GitHub Release is published yet (0 releases); builds are GitHub Actions artifacts. Updates, when published, come only from codEEnum releases: https://github.com/AgentAnam/codEEnum-MultiMuse/releases

## Features

- **CE Hub** — dashboard with account/provider/category/group-chat counts, accounts grouped by category; click an account to open or switch to it.
- **Categories** — filter accounts by category (All / each category / Uncategorized / Manage categories) in CE Hub and Chats. Assign a category from the account edit group field.
- **Broadcast** — Settings → 1-Click Broadcast: send one prompt to all, or one channel's, signed-in accounts, with progress and errors.
- **Compare** — Settings → Compare: select 2+ signed-in accounts, send one prompt in parallel, and view replies side by side with status and Refresh. Providers that do not populate direct-chat records may stay on "waiting" even after answering in their webview.
- **Privacy PIN** — optional app-open lock, 4–12 digits, Argon2id-hashed (PIN itself never stored), 5 failed attempts = 60-second lockout. Change/remove requires the current PIN. **If you forget the PIN there is no recovery** — you must delete the app data file `privacy-pin.json` in the app data folder, which also removes the lock; keep a note of your PIN somewhere safe.
- Isolated account sessions, English-only UI, codEEnum branding.

## Requirements

- **Windows:** Windows x64. Installer: `codEEnum-MultiMuse-windows-x64-setup.exe` (NSIS).
- **Android:** arm64 (arm64-v8a) device, Android 7.0+ (minSdk 24). APK: `codEEnum-MultiMuse-android-arm64-debug.apk` — this is a **debug-signed** beta APK; Android may warn about installing from an unknown source.

## Install

1. Download the exe/APK from the GitHub Actions run artifacts (no Release published yet).
2. Verify the SHA-256: checksums are printed in the workflow run log only (Windows `Get-FileHash`, Android `sha256sum` steps) — they are not bundled as a checksum file in the artifact. Compare your file's hash with the log value before installing.
3. Windows: run the setup exe and follow the installer. Android: open the APK and allow install if prompted.

## Build

Windows exe and Android APK are built with GitHub Actions (`.github/workflows/build.yml`) on this public repository.

## Security

Sync bundles are encrypted with Argon2id key derivation + AES-256-GCM. Legacy PBKDF2-SHA256 bundles can still be opened. Privacy PIN is stored only as an Argon2id salt+hash.

## Attribution

Based on [ldjx7/multi-agent-account-manager](https://github.com/ldjx7/multi-agent-account-manager), Apache-2.0. See `LICENSE` and `NOTICE`. Upstream sponsor/community content was removed in this rebrand; no upstream update, announcement, sponsor, or community service is used.
