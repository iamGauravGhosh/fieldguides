#!/usr/bin/env node
import { fileURLToPath } from 'node:url'
import { createLanguage } from '../new-language.mjs'
const [slug, language = slug, ...extra] = process.argv.slice(2)
try {
  if (extra.length) throw new Error('Usage: pnpm new:language <slug> ["Language name"]')
  const result = await createLanguage(fileURLToPath(new URL('../../../', import.meta.url)), slug, language)
  console.log(`Created ${result.destination} (port ${result.port}).\nRun pnpm install, then pnpm --filter ${result.packageName} dev.`)
} catch (error) { console.error(error.message); process.exitCode = 1 }
