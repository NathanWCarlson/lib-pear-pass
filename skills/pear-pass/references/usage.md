# Pear Pass Usage

## Install deps
From repo root:

```
npm install autopass corestore
```

## Set storage path
Use a local directory per device:

```
export PEAR_PASS_DIR="$HOME/.pear-pass"
```

## Basic operations
- Add secret: `node skills/pear-pass/scripts/add_secret.js <key> <value>`
- Get secret: `node skills/pear-pass/scripts/get_secret.js <key>`
- List keys: `node skills/pear-pass/scripts/list_secrets.js`

## Pair another device
1) On device A: `node skills/pear-pass/scripts/create_invite.js`
2) On device B: `node skills/pear-pass/scripts/pair_invite.js <invite>`

## Notes
- P2P, no server storage.
- Back up the storage directory; losing it loses access.
