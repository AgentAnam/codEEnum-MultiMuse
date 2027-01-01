# Changelog

## 1.0.11 — 2027-01-01

- Architecture change, published to fix (not yet runtime-verified): maximized chat window no longer uses an extra webview. Extra-webview layering repeatedly left the main stage showing through the maximized window (bar account differed from visible chat, blank left side, Anam 1 Jan). Maximize now uses a single-stage swap: the proven main stage switches to that account and stretches full-width below the chat bar (app chrome hidden); Restore/Minimize/Close/Esc switch back to the previous account. Normal (non-maximized) chat windows keep their own webview and dock behaviour.
- Runtime/device test pending Anam's installed test. Android APK is debug-signed; Windows exe is unsigned.

## 1.0.10 — 2027-01-01

- Normal chat window: always clamped fully inside the viewport, so the bar/title/controls are never cut off at the edge.
- Chat webview z-order: layer order is now stage < manager (window bar) < chat-window webviews, raised last in window z order with a synchronous Windows raise, so the chat is not behind other layers and the bar stays clickable in front.
- Maximize/Minimize/Close act directly on pointerdown exactly once per press (the synthetic-click route could double-toggle Maximize so it appeared to do nothing).
- Loading state hides and the window body becomes transparent once the backend confirms the chat webview attached.
- Runtime/device test pending. Android APK is debug-signed; Windows exe is unsigned.

## 1.0.9 — 2026-12-31

- Fix: maximize still blank left ~25% in 1.0.8 (Anam screenshot 13:57). The visible chat was the main-stage webview showing through the maximized chat-window body at the stage offset (bar account differed from visible chat), while the extra webview was missing/not attached (warm-pool cap prewarm could silently return none). Now: main stage is hidden while a maximized chat window is open, maximized rect is truly x=0 full physical width, chat-window body is opaque with a Loading chat state, missing-webview sync returns an error and the frontend retries every 2.5s while windows are open, warm-pool minimum capacity raised, and extra bounds are logged for diagnosis.

## 1.0.8 — 2026-12-31

- Fix: maximize Restore, email hidden and minimize visible were good, but chat content stayed right-shifted with a big blank left side (~25% width). Root cause: the native webview rect came from frontend state x/width, which can drift from the CSS-maximized DOM window and land at the main-stage offset. Now the frontend measures the real chat-window body DOM rect and sends a maximized flag; the backend computes a maximized rect directly from the physical window size (x = 6px body margin only, full width), with a unit test pinning the layout math.
- Fix: Chinese template/prompt text (workflow template ended with Chinese for "My requirement is:"). All templates/prompts swept to English: workflow template, relay/group prompt wrappers, Creative Studio protocol prompt, and saved-template phrase sweep.
- Fix: top-right account chip still showed the full email. It now shows only the account icon and "My Account" — no email, no name.

## 1.0.7 — 2026-12-30

- Fix: maximize full screen but chat content stayed narrow with a big blank side. Native chat-window webview bounds are now always re-applied (layout cache bypassed) with a page resize nudge, and the frontend re-syncs bounds after maximize/restore/minimize so the webview viewport really resizes.
- Fix: chat bar/dock/lists still showed the full account email. Account email is now hidden everywhere; only the account name/ID shows.
- Fix: Meta Accounts Center still Chinese in 1.0.6. English forcing now also re-runs after popup page load finishes and keeps translating known labels for the first minute (React re-renders restored Chinese); popup title is English. Honest limit: Meta account language is server-side; if a deep page still shows Chinese, change Language once in Meta Account settings — main labels are translated in-app.

## 1.0.6 — 2026-12-30

- Chat window Minimize/Maximize/Close act on pointerdown so native webview overlays cannot make them appear dead; minimize dock and controls are visible in both light and dark themes.
- Maximize is true full-screen (100vw/100vh) with the ID bar on top; Restore and dock click return to the default window.
- Injected Chinese context wrapper is stripped before sending and hidden in rendered/copied messages; only the latest question remains, English only.

## 1.0.5 — 2026-12-30

- New: All Command (top bar, CE Hub Quick Actions, and Settings beside Compare). Like Compare: every Muse / AI agent account is listed with a checkbox, select one or many or Select All, write one command in the box below, and Send Command delivers it to every selected account chat box. Sent/Failed is shown per account; accounts that are not signed in or do not support direct send are listed with the reason and cannot be selected.
- Chat windows: the bar above each chat box shows the account ID with Minimize / Maximize / Close. Opening another account leaves the previous chat box in its normal/default window. Maximize makes it full screen with the bar on top; minimize sends the chat box with its ID to the bottom dock; clicking the bottom item returns it to the default window.

## 1.0.4 — 2026-12-30

- Fix: Meta Accounts Center still Chinese in 1.0.3. Meta account language can be server-side, so locale parameter + one cookie reload was not enough. Now: locale/hl/lang English parameters, Chinese locale cookies cleared and English cookies set on all Meta domains, up to 2 guarded reloads, and an in-page English translation fallback for known Accounts Center labels so the visible UI is English. Also fixed a popup bug where an already-English Accounts Center URL fell back to about:blank. If some deep page still shows Chinese, change the account language once inside Meta Account settings; the main labels are translated in-app.
- Fix: chat-window Minimize/Maximize ghost text overlapping top nav tabs and buttons not working. The window bar could slide under the translucent top bar (maximize placed it at y=48). Now windows are clamped below the top bar on open/drag/maximize/render, the bar is solid and topmost with clickable controls.
- Fix: no update option showing. Auto-check ran only at startup then every 30 minutes, and the Update chip only appeared after a check found one. Now checks run every 5 minutes and on focus, and a Check updates / Update vX chip is always visible in the top bar.

## 1.0.3 — 2026-12-30

- Fix: multi-chat windows now work for lightweight/Direct Muse accounts (v1.0.2 excluded them, so Window did nothing). Switching to a Direct account no longer closes its chat-window webview.
- Chat windows show obvious Minimize / Maximize / Close buttons with labels in the window bar.
- Fix: Meta Accounts Center popup opens in English reliably (English start URL, shared account profile, locale cookie + one guarded reload; Meta ignored the locale parameter alone).
- Fix: top title bar overlap — brand/title/nav/controls no longer overlap; title hides on narrower windows.

## 1.0.2 — 2026-12-30

- Multi-chat windows (desktop): multiple account chats can stay open at the same time in separate movable windows with minimize, maximize/restore, close, drag and resize. Opening another account no longer closes the previous one — the account you leave stays open in its own window so running text/work continues. Use the **Window** button on an account row or in the stage header to open any webview account in a window; minimized windows sit in a dock at the bottom-left. Closing a window only hides it; the account stays signed in. Native-protocol (lightweight) accounts keep using the main stage and cannot be windowed.
- Meta Accounts Center opened inside the app now defaults to English (`locale=en_US`, English navigator language) instead of Chinese.
- Published as a GitHub release (not a prerelease) with Windows exe, Android APK and latest.json assets and SHA-256 hashes in the release notes. The Android APK is debug-signed.

## 1.0.1 — 2026-12-29

- Sponsors hard-disabled end-to-end: the frontend no longer invokes `get_sponsors`, and the backend sponsor fetch returns the empty disabled payload without resolving a server URL, touching the network, or reading/writing the sponsor cache — in every configuration. (In 1.0.0 the payload was discarded and never rendered, but the fetch itself was still reachable when a sync server was configured.)
- Published as a GitHub release (not a prerelease) with Windows exe, Android APK and latest.json assets and SHA-256 hashes in the release notes. The Android APK is debug-signed.

## 1.0.0 — 2026-12-29

- Final release after beta.9 testing (beta.8 and beta.9 tested OK, no visual issues found).
- English UI, CE Hub/Categories/Broadcast/Compare, Privacy PIN, selectable providers including Gemini, sponsors hard-disabled, Google sign-in via the free Cloudflare Worker sync server at `sync.codeenum.com`.
- Published as a GitHub release (not a prerelease) with Windows exe, Android APK and latest.json assets and SHA-256 hashes in the release notes. The Android APK is debug-signed.

## 1.0.0-beta.9 — 2026-12-29

- Updater: prerelease builds no longer try the dead `/releases/latest/download/latest.json` manifest first; they go straight to the prerelease-aware GitHub releases list.
- Inactive upstream paths disabled: compile-time server release/thanks endpoints and frontend hot-update check are hard-disabled; updates come only from codEEnum GitHub Releases.
- Docs: manual update explicitly required once from beta.5 and earlier; beta.6+ should see newer betas in-app.
- Published as a GitHub prerelease (beta) with Windows exe, Android APK and latest.json assets and SHA-256 hashes in the release notes.

## 1.0.0-beta.8 — 2026-12-29

- English sweep: remaining visible Chinese text is English — auto account names (signed-in / waiting-to-sign-in placeholders and numbered accounts), time-zone and notification-sound labels, PDF page markers, language option labels, and the last untranslated UI strings. Custom names you typed yourself are unchanged.
- Providers: Gemini is now selectable like the other providers (MusePrime option-list parity); it uses the existing native-protocol sign-in flow.
- Sponsors: sponsor machinery is hard-disabled — no sponsor data is stored, no sponsor impressions are tracked, and the sponsors view can never open or render.
- PRIVACY: new `sync.codeenum.com` section describing Google sign-in (verified email, account linking, device session, one-time poll handoff) and encrypted snapshot/blob storage on Cloudflare; README first-run wording qualified for the optional sync account.
- Published as a GitHub prerelease (beta) with Windows exe, Android APK and latest.json assets and SHA-256 hashes in the release notes.

## 1.0.0-beta.7 — 2026-12-28

- Google sign-in wired end to end: free Cloudflare Worker sync server (`sync-server-cf/`, route `sync.codeenum.com`) with `/auth/google/start`, `/auth/google/callback` (code exchange + ID-token JWKS verification) and one-time `/auth/google/poll` session handoff; app **Continue with Google** button enabled with the sync server URL (default `https://sync.codeenum.com`), opens the system browser and polls for the session. Google OAuth secrets live only as Cloudflare Worker secrets — until the owner sets them, sign-in honestly reports not configured. No fake login.

## 1.0.0-beta.6 — 2026-12-28

- Updater is prerelease-aware: beta builds now find newer beta prereleases via the GitHub releases list (the old `/releases/latest` check skipped prereleases), prerelease versions compare correctly (beta.5 → beta.6), and each release publishes a `latest.json` manifest asset (generated in CI by `scripts/make-latest-json.mjs`) with per-platform URL/SHA-256/size. Manual beta update steps are documented in the README.
- Update download validation tightened: downloads are accepted only from `AgentAnam/codEEnum-MultiMuse` GitHub Releases over HTTPS; other GitHub repositories/hosts and server hosts are rejected.
- English sweep: group shared-skill presets (name, description and injected content) and built-in brain preset labels are English.
- Docs: README documents where Contacts/Proxies/Global Notebook/Thanks live and how Pin/always-on-top works (list pinning; no OS always-on-top window mode); NOTICE carries the 2026 copyright year; PRIVACY no longer pins a stale beta version.
- Published as a GitHub prerelease (beta) with Windows exe, Android APK and latest.json assets and SHA-256 hashes in the release notes.

## 1.0.0-beta.5 — 2026-12-28

- Accent: default blue accent/primary replaced with codEEnum orange (light and dark themes, saved old-blue accent migrates to orange; other accent presets remain selectable with English labels).
- Sponsors removed/hidden: no sponsor banner, sidebar zone, topbar/mobile sponsor entry, inline proxy sponsor strip, or sponsor list is shown.
- README: tagline grammar fixed ("Your information, without limits.") and the Providers heading no longer carries an old beta label.
- Published as a GitHub prerelease (beta) with Windows exe + Android APK assets and SHA-256 hashes in the release notes.

## 1.0.0-beta.4 — 2026-12-27

- English sweep: Broadcast prompt templates (/sum, /tr, /code, /polish) and their prompt text are now English, including untouched built-in templates saved by earlier versions (custom templates unchanged). Extension, permission descriptions and sync-server config comments are English; README/docs have no Chinese. Internal storage keys/protocol names and LICENSE/NOTICE attribution are unchanged.
- Account dialog: "Continue with Google" option added, honestly disabled until a Google OAuth client ID and sync-server callback are configured (see `.env.example`). No fake Google sign-in; username/password works now.
- Published as a GitHub prerelease (beta) with Windows exe + Android APK assets and SHA-256 hashes in the release notes.

## 1.0.0-beta.3 — 2026-12-27

- Installer fix: visible install directory is now `codEEnum Multi Muse` (publisher codEEnum). Upgrading from beta.1/beta.2 migrates a previous `Diehao` install folder to `codEEnum Multi Muse`; uninstall/upgrade registry key (product name) is unchanged.
- CE Workspace: Quick Actions (Add/Broadcast/Compare/Command Ctrl+K/Privacy Lock/Notes), AI Platforms grid with per-platform add, top-level Chats/Broadcast/Compare tabs.
- Broadcast: target account chips, Prompt Templates (saved + built-in), Recent Broadcasts history with Reuse.
- Logo/icon: blue upstream in-app logo replaced with transparent codEEnum logo (bigger in top bar/CE Hub); taskbar/desktop/Android icon bigger (96% fill), transparent corners.
- Android downloads now save under `Pictures/codEEnum Multi Muse` / `Movies/codEEnum Multi Muse` instead of Diehao folders.
- Providers: selectable Muse, ChatGPT, Claude, DeepSeek, Perplexity, Grok, Manus, Hark, Cue and Dot accounts. The Xiaodou provider is hidden unless you already have accounts for it, and shows an English name (no Chinese in the UI).
- **Add Custom Provider**: visible third-party custom-provider option in CE Hub Quick Actions, the AI Platforms grid and the + / Add menus.
- Compare: copy reply and Save to Notes. Brand badges on CE Hub accounts; Contacts/Proxies/Global Notebook quick actions; Thanks FAQ.
- Privacy PIN fix: PIN commands registered in Tauri permissions (build.rs + capabilities) and the lock gate now fails closed with Retry instead of opening on error.
- Published as a GitHub prerelease (beta) with Windows exe + Android APK assets and SHA-256 hashes in the release notes.

## 1.0.0-beta.2 — 2026-12-27

- **CE Hub** dashboard: account/provider/category/group-chat counts, accounts grouped by category, click to open/switch.
- **Categories**: filter by category in CE Hub and Chats (All / each category / Uncategorized / Manage).
- **Broadcast**: Settings → 1-Click Broadcast, one prompt to all or one channel's signed-in accounts.
- **Compare**: Settings → Compare, one prompt to 2+ selected accounts, side-by-side replies with status/Refresh.
- **Privacy PIN**: optional app-open lock, 4–12 digits, Argon2id hash only, 5 failures = 60s lockout, no PIN recovery (see README).
- Fixed remaining codEEnum branding: tray, NSIS install directory, browser extension strings/icons, community links, WebDAV placeholder.
- Removed upstream app logo.
- Windows x64 NSIS exe; Android arm64 debug APK, minSdk 24 (Android 7.0+). SHA-256 checksums are printed in the GitHub Actions workflow log only.
- At beta.2 time builds were GitHub Actions artifacts only; beta.2/beta.3 are now also published as GitHub prereleases (see Releases).

## 1.0.0-beta.1 — 2026-12-27

- First codEEnum Multi Muse beta: English UI, Argon2id + AES-256-GCM sync bundles, Windows exe and Android APK via GitHub Actions.
