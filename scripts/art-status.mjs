import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const { day } = JSON.parse(readFileSync('state/world.json', 'utf8'))
const pending = [], missing = []
for (let n = 1; n <= day; n++) {
  const name = 'day-' + String(n).padStart(3, '0')
  const base = 'daily-illustrations/' + name
  if (existsSync(base + '.png')) continue
  if (!existsSync(base + '.md') || !existsSync('reports/' + name + '.md')) missing.push(name)
  else pending.push(name)
}
console.log(JSON.stringify({ day, pending, missing }, null, 2))
