import { copyFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const srcDir = resolve(__dirname, '../src')
const distDir = resolve(__dirname, '../dist')

if (!existsSync(distDir)) {
  mkdirSync(distDir, { recursive: true })
}

for (const file of ['base.css']) {
  const src = resolve(srcDir, file)
  if (existsSync(src)) {
    copyFileSync(src, resolve(distDir, file))
  }
}
