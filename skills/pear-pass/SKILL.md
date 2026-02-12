---
name: pear-pass
description: P2P encrypted secrets sharing and storage using lib-pear-pass (autopass). Use when storing, retrieving, listing, or pairing secrets across devices without cloud servers, or when replacing 1Password with local P2P secrets.
---

# Pear Pass

## Overview
Manage secrets locally with lib-pear-pass (autopass) and share them peer-to-peer without a central server.

## Quick Start
1) Install deps (once): see `references/usage.md`.
2) Set `PEAR_PASS_DIR` for local storage.
3) Use scripts in `scripts/` to add/get/list secrets.

## Core Tasks
- **Add secret**: `node skills/pear-pass/scripts/add_secret.js <key> <value>`
- **Get secret**: `node skills/pear-pass/scripts/get_secret.js <key>`
- **List keys**: `node skills/pear-pass/scripts/list_secrets.js`
- **Pair device**: create invite on one device, pair on the other.

## Pairing Workflow
1) Device A: `node skills/pear-pass/scripts/create_invite.js`
2) Device B: `node skills/pear-pass/scripts/pair_invite.js <invite>`
3) Verify by listing keys.

## Notes
- P2P only; no servers.
- Back up the local storage directory.
- Prefer device‑keypair per machine; revoke by removing writer key.

## References
- `references/usage.md`
