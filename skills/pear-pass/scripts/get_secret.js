const Autopass = require('autopass')
const Corestore = require('corestore')

const key = process.argv[2]
if (!key) {
  console.error('Usage: node get_secret.js <key>')
  process.exit(1)
}

const dir = process.env.PEAR_PASS_DIR || './.pear-pass'

;(async () => {
  const pass = new Autopass(new Corestore(dir))
  await pass.ready()
  const value = await pass.get(key)
  await pass.close()
  if (value == null) process.exit(2)
  process.stdout.write(String(value))
})().catch(err => {
  console.error(err)
  process.exit(1)
})
