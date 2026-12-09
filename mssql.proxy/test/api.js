import assert from 'node:assert'
import { suite, test, before, after } from 'node:test'
import worker from '../src/worker.js'
import '../src/env.js'

suite('API', $ => {
  let server
  before($ => {
    server = worker()
  })
  after($ => {
    server.close()
  })

  test('Execute queries', async $ => {
    let q = await fetch('http://localhost:1433', {
      method: 'POST',
      body: JSON.stringify({
        url: process.env.MSSQL,
        sql: 'Select 6 * 7 As theAnswer',
      })
    })
    let j = await q.json()
    assert.equal(j.recordset[0].theAnswer, 42)
  })

})
