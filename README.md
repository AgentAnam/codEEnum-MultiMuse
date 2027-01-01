# codEEnum Multi Muse

Your information, without limits. Manage multiple Muse accounts in isolated sessions — Windows + Android, by codEEnum.

> Status: 1.0.10 (2027-01-01). English UI. GitHub Release v1.0.10 is published with Windows exe and Android APK assets. Updates, when published, come only from codEEnum releases: https://github.com/AgentAnam/codEEnum-MultiMuse/releases

## Features

- **CE Hub / CE Workspace** — dashboard with account/provider/category/group-chat counts, accounts grouped by category, Quick Actions (Add, Broadcast, Compare, All Command, Command, Privacy Lock, Global Notebook, Contacts, Proxies), and an AI Platforms grid with per-platform add and account/signed-in counts. Click an account to open or switch to it. Brand badges show on CE Hub accounts.
- **Categories** — filter accounts by category (All / each category / Uncategorized / Manage categories) in CE Hub and Chats. Assign a category from the account edit group field.
- **Broadcast** — send one prompt to all, or selected, signed-in accounts, with target chips, saved + built-in prompt templates, recent-broadcast history with Reuse, progress and errors.
- **All Command** — one click on the top-bar / CE Hub **All Command** button opens it directly: select one, many, or Select All Muse / AI agent accounts, write one command, and Send Command delivers it to every selected account chat box, with Sent/Failed shown per account.
- **Multi-chat windows** — each chat box sits under its own bar showing the account ID with Minimize / Maximize / Close. Opening another account leaves the previous in its normal window; Maximize is full screen with the bar on top; Minimize sends it with its ID to the bottom dock; clicking the dock item returns it to the default window.
- **Compare** — select 2+ signed-in accounts, send one prompt in parallel, and view replies side by side with status, Refresh, copy reply and Save to Notes. Providers that do not populate direct-chat records may stay on "waiting" even after answering in their webview.
- **Privacy PIN** — optional app-open lock, 4–12 digits, Argon2id-hashed (PIN itself never stored), 5 failed attempts = 60-second lockout. Change/remove requires the current PIN. The PIN is an app-open gate only — it does **not** encrypt stored account/session data on disk. **If you forget the PIN there is no recovery** — you must delete the app data file `privacy-pin.json` in the app data folder, which also removes the lock; keep a note of your PIN somewhere safe.
- **Providers** — selectable Muse, ChatGPT, Claude, DeepSeek, Perplexity, Grok, Manus, Gemini, Hark, Cue and Dot accounts, plus **Add Custom Provider** for third-party providers (CE Hub Quick Actions / AI Platforms / + menu). The Xiaodou provider is hidden unless you already have accounts for it, and shows an English name.
- **Contacts / Proxies / Global Notebook / Thanks** — open them from the CE Hub Quick Actions row (Contacts, Proxies, Global Notebook); Notes also opens from Compare → Save to Notes, and the Thanks list opens from the top-bar Special Thanks (♥) button.
- **Pin / always on top** — pin a conversation, account or group chat (Pin button on its row/menu) to keep it at the top of the chat/account list; pinned items always stay above unpinned ones regardless of sort order. This pins items inside the app list — there is no operating-system always-on-top window mode.
- **Google sign-in (account)**: **Continue with Google** opens Google in your browser via the free Cloudflare Worker sync server at `https://sync.codeenum.com` (source: `sync-server-cf/`), then signs you in automatically. Google sign-in is configured on `sync.codeenum.com` and has been tested working. Username/password sign-in also works.
- Isolated account sessions, English-only UI, codEEnum branding with a transparent, reasonably bigger taskbar/desktop/Android icon and transparent in-app logo.

## Core flows

- **Add account**: CE Hub Quick Actions / AI Platforms grid / + menu → pick a provider (or **Add Custom Provider** for a third-party site) → sign in inside that account's isolated session. Login persists per account until you sign out or remove it; accounts do not share cookies with each other.
- **Switch / open**: click an account in CE Hub or Chats. **Remove / sign out**: account menu → Sign out, or Remove this account (removing clears that account's local browser profile and cookies and cannot be undone).
- **Reload / zoom / theme**: reload the account page from its toolbar; font & UI zoom and light/dark theme are in Settings → Appearance (theme applies immediately).
- **Window**: minimize to the system tray on close (optional, Settings), full-screen from the window controls. Share/network links (e.g. Muse Network) can be opened with a chosen signed-in account from the link opener.
- **First run**: install, open the app, add your first account — local use needs no codEEnum account or server sign-up. Optional Google sign-in / sync uses the codEEnum sync server at `sync.codeenum.com` (see PRIVACY.md). Optionally set a Privacy PIN (below).

## Requirements

- **Windows:** Windows x64. Installer: `codEEnum-MultiMuse-windows-x64-setup.exe` (NSIS).
- **Android:** arm64 (arm64-v8a) device, Android 7.0+ (minSdk 24). APK: `codEEnum-MultiMuse-android-arm64-debug.apk` — this is a **debug-signed** APK; Android may warn about installing from an unknown source.

## Install

1. Download from the published release: [codEEnum Multi Muse 1.0.10](https://github.com/AgentAnam/codEEnum-MultiMuse/releases/tag/v1.0.10)
   - Windows x64: [codEEnum-MultiMuse-windows-x64-setup.exe](https://github.com/AgentAnam/codEEnum-MultiMuse/releases/download/v1.0.10/codEEnum-MultiMuse-windows-x64-setup.exe)
   - Android arm64: [codEEnum-MultiMuse-android-arm64-debug.apk](https://github.com/AgentAnam/codEEnum-MultiMuse/releases/download/v1.0.10/codEEnum-MultiMuse-android-arm64-debug.apk)
2. Verify the SHA-256 before installing (Windows `Get-FileHash`, Android `sha256sum`):
   - SHA-256 hashes are listed in the GitHub Release notes for v1.0.10.
3. Windows: run the setup exe and follow the installer — it installs into a **codEEnum Multi Muse** folder (fixed in beta.3; the old Diehao folder name is migrated automatically). Android: open the APK and allow install if prompted.

## Updates

- In-app update check is prerelease-aware: beta builds see newer beta prereleases (not only stable releases), and each release publishes a `latest.json` updater manifest asset with per-platform download URL, SHA-256 and size.
- Update downloads are accepted **only** from `AgentAnam/codEEnum-MultiMuse` GitHub Releases; any other host or repository is rejected.
- Manual update (required once from beta.5 and earlier; beta.6+ should see newer releases in-app): download the newest exe/APK from https://github.com/AgentAnam/codEEnum-MultiMuse/releases , verify its SHA-256 against the release notes, and install over the existing app.

## Runtime testing note

Beta.8 and beta.9 were tested OK with no visual issue found. Gemini, updater and multi-chat window runtime behaviour on 1.0.10 has not been separately device-tested yet. The Android APK is debug-signed (see Requirements above).

## Build

Windows exe and Android APK are built with GitHub Actions (`.github/workflows/build.yml`) on this public repository.

## Security

Sync bundles are encrypted with Argon2id key derivation + AES-256-GCM. Legacy PBKDF2-SHA256 bundles can still be opened. Privacy PIN is stored only as an Argon2id salt+hash.

## Attribution

Based on [ldjx7/multi-agent-account-manager](https://github.com/ldjx7/multi-agent-account-manager), Apache-2.0. See `LICENSE` and `NOTICE`. Upstream sponsor/community content was removed in this rebrand; no upstream update or community service is used, and sponsor fetching is hard-disabled in code (no network, no cache).
