const Autopass = require('autopass')
const Corestore = require('corestore')

const dir = process.env.PEAR_PASS_DIR || './.pear-pass'

;(async () => {
  const pass = new Autopass(new Corestore(dir))
  await pass.ready()
  const inv = await pass.createInvite()
  await pass.close()
  process.stdout.write(inv)
})().catch(err => {
  console.error(err)
  process.exit(1)
})
