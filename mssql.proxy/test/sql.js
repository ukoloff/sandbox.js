import assert from 'node:assert'
import { suite, test } from 'node:test'
import '../src/env.js'
import sql from '../src/sql.js'
import mssql from 'mssql'

suite('SQL', $ => {

  test('Connect to MS SQL', async function (t) {
    var q = await sql()

    let z = await q.query`Select 6 * 7 As theAnswer`
    await q.close()
    assert(z.recordset[0].theAnswer, 42)
  })

  test('Use placeholders', async function () {
    let h = await sql()
    let r = await h.request()
      .input('a', mssql.Int, 6)
      .input('b', mssql.Int, 7)
      .query('Select @a * @b as theAnswer')
    assert(r.recordset[0].theAnswer, 42)
  })
})
