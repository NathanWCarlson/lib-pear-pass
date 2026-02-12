const Autopass = require('autopass')
const Corestore = require('corestore')

const invite = process.argv[2]
if (!invite) {
  console.error('Usage: node pair_invite.js <invite>')
  process.exit(1)
}

const dir = process.env.PEAR_PASS_DIR || './.pear-pass'

;(async () => {
  const pair = Autopass.pair(new Corestore(dir), invite)
  const pass = await pair.finished()
  await pass.ready()
  await pass.close()
  process.stdout.write('OK')
})().catch(err => {
  console.error(err)
  process.exit(1)
})
