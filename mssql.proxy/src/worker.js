import { createServer } from "node:http";
import { json } from "node:stream/consumers";
import mssql from 'mssql'
import sql from './sql.js'

export default function worker() {
  const server = createServer(handle)
    .listen(Number(process.env.PORT) || 1433, 'localhost')
  return server
}

async function handle(req, res) {
  let out
  try {
    const body = await json(req)
    const h = await sql(body.url)
    const q = h.request()
    const { parameters } = body
    if (parameters)
      for (const [k, v] of Object.entries(parameters)) {
        q = q.input(k, v)
      }
    out = await q.query(body.sql)
    h.close()
  } catch (e) {
    out = {
      error: e.name,
      message: e.message
    }
  }
  res.end(JSON.stringify(out))
}
