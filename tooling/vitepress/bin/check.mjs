#!/usr/bin/env node
import { resolve } from 'node:path'
import { checkSite } from '../check-site.mjs'
try {
  const result = await checkSite(resolve('docs'))
  console.log(`Validated ${result.pages} documentation pages and ${result.links} local links.`)
} catch (error) { console.error(error.message); process.exitCode = 1 }
