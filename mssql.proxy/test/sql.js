import assert from 'node:assert'
import { suite, test } from 'node:test'
import mssql from 'mssql'
import '../src/env.js'
import sql from '../src/sql.js'

suite('SQL', $ => {

  test('Connect to MS SQL', async function () {
    var q = await sql()

    let z = await q.query`Select 6 * 7 As theAnswer`
    q.close()
    assert.equal(z.recordset[0].theAnswer, 42)
  })

  test('Use placeholders', async function () {
    let h = await sql()
    let r = await h.request()
      .input('a', 6)
      .input('b', 7)
      .query('Select @a * @b as theAnswer')
    h.close()
    assert.equal(r.recordset[0].theAnswer, 42)
  })

  test('Use strings', async function () {
    let txt = 'Превед, medved!'
    let h = await sql()
    let r = await h.request()
      .input('txt', txt)
      .query('Select txt As theText, Len(txt) As theLen From (Select @txt as txt) As T')
    h.close()
    assert.equal(r.recordset[0].theText, txt)
    assert.equal(r.recordset[0].theLen, txt.length)
  })

  test('List table', async function () {
    let h = await sql()
    let q = await h.query`Select * From tblADComputers`
    await h.close()
    assert(q.recordset.length)
  })
})
