import assert from 'node:assert'
import { suite, test } from 'node:test'
import '../src/env.js'
import sql from '../src/sql.js'

suite('SQL', $ => {

  test('Connect to MS SQL', async function (t) {
    var q = await sql()

    let z = await q.query`Select 6 * 7 As theAnswer`
    await q.close()
    assert(z.recordset[0].theAnswer, 42)
  })
})
