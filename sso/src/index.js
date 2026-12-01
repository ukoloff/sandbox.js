const express = require('express')
const { sso } = require('node-expose-sspi')

const app = express()
const router = express.Router()

router.use(sso.auth())
router.use((req, res) => {
  res.json({
    sso: req.sso,
  })
})

app.use((req, res, next) => {
   res.setHeader('x-clacks-overhead', 'GNU Terry Pratchett')
   next()
})
app.use('/sso', router)
app.use('/', (req, res) => {
  res.type('html')
  res.end(`<h1>Kerberos SSO</h1>
<li><a href="/sso">Authorize</a>!
<hr>
<li><a href="https://github.com/jlguenego/node-expose-sspi">node-expose-sspi</a>
    `)
})

app.listen(80, () => console.log('Server started'))
