/* eslint-disable @typescript-eslint/no-require-imports */
const { createServer } = require('http')
const next = require('next')

const dev = process.env.NODE_ENV === 'development'
const hostname = 'localhost'
const port = parseInt(process.env.PORT, 10) || 3000

const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer((req, res) => {
    handle(req, res)
  }).listen(port, () => {
    console.log(`> Widestway ready on http://${hostname}:${port}`)
  })
})
