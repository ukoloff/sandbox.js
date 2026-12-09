import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnvFile } from 'node:process'

const env = join(import.meta.dirname, '../.env')
if (existsSync(env)) {
  loadEnvFile(env)
}
