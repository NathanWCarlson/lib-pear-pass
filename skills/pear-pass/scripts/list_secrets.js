const Autopass = require('autopass')
const Corestore = require('corestore')

const dir = process.env.PEAR_PASS_DIR || './.pear-pass'

;(async () => {
  const pass = new Autopass(new Corestore(dir))
  await pass.ready()
  const stream = pass.list()
  stream.on('data', (entry) => {
    console.log(entry.key)
  })
  stream.on('end', async () => {
    await pass.close()
  })
})().catch(err => {
  console.error(err)
  process.exit(1)
})
