# codEEnum Multi Muse

Infinite your information. Manage multiple Muse accounts in isolated sessions — Windows + Android, by codEEnum.

> Status: beta 1.0.0-beta.1. English UI. Updates come only from codEEnum releases: https://github.com/AgentAnam/codEEnum-MultiMuse/releases

## Build

Windows exe and Android APK are built with GitHub Actions (`.github/workflows/build.yml`) on this public repository. Artifacts include SHA-256 checksums.

## Security

Sync bundles are encrypted with Argon2id key derivation + AES-256-GCM. Legacy PBKDF2-SHA256 bundles can still be opened.

## Attribution

Based on [ldjx7/multi-agent-account-manager](https://github.com/ldjx7/multi-agent-account-manager), Apache-2.0. See `LICENSE` and `NOTICE`. Upstream sponsor/community content was removed in this rebrand; no upstream update, announcement, sponsor, or community service is used.
