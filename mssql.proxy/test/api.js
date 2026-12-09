import assert from 'node:assert'
import { suite, test, before, after } from 'node:test'
import worker from '../src/worker.js'
import '../src/env.js'

suite('API', $ => {
  let server

  before((t, cb) => {
    server = worker()
    server.on('listening', cb)
  })

  after($ => {
    server.close()
  })

  async function Fire(data) {
    let q = await fetch(`http://localhost:${server.address().port}`, {
      method: 'POST',
      body: JSON.stringify({
        url: process.env.MSSQL,
        ...data
      })
    })
    return await q.json()
  }

  test('Execute queries', async $ => {
    let j = await Fire({
      sql: 'Select 6 * 7 As theAnswer',
    })
    assert.equal(j.recordset[0].theAnswer, 42)
  })

  test('Use placeholders', async function () {
    let j = await Fire({
      sql: 'Select @a * @b as theAnswer',
      parameters: {
        a: 6,
        b: 7,
      }
    })
    assert.equal(j.recordset[0].theAnswer, 42)
  })

  test('Use strings', async function () {
    let txt = 'Превед, medved!'
    let j = await Fire({
      sql: 'Select txt As theText, Len(txt) As theLen From (Select @txt as txt) As T',
      parameters: { txt }
    })
    assert.equal(j.recordset[0].theText, txt)
    assert.equal(j.recordset[0].theLen, txt.length)
  })

  test('List table', async function () {
    let N = 27
    let j = await Fire({
      sql: `Select Top ${N} * From tblADComputers`,
    })
    assert.equal(j.recordset.length, N)
  })

})
