const Autopass = require('autopass')
const Corestore = require('corestore')

const key = process.argv[2]
const value = process.argv[3]
if (!key || !value) {
  console.error('Usage: node add_secret.js <key> <value>')
  process.exit(1)
}

const dir = process.env.PEAR_PASS_DIR || './.pear-pass'

;(async () => {
  const pass = new Autopass(new Corestore(dir))
  await pass.ready()
  await pass.add(key, value)
  await pass.close()
  console.log('OK')
})().catch(err => {
  console.error(err)
  process.exit(1)
})
