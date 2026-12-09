import assert from 'node:assert'
import { suite, test, before, after } from 'node:test'
import worker from '../src/worker.js'

suite('API', $ => {
  let server
  before($ => {
    server = worker()
  })
  after($ => {
    server.close()
  })

})
