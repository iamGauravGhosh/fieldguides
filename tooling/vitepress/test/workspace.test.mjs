import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createLanguage } from '../new-language.mjs'
import { checkSite } from '../check-site.mjs'
import { defineFieldguideConfig } from '../config.mjs'

test('language scaffold is independent, checked, and leaves existing apps intact', async () => {
  const root = await mkdtemp(join(tmpdir(), 'fieldguides-workspace-'))
  try {
    await mkdir(join(root, 'apps/c'), { recursive: true })
    await writeFile(join(root, 'pnpm-workspace.yaml'), 'packages:\n  - apps/*\n')
    const original = JSON.stringify({ name: '@apps/c', fieldguide: { port: 5173 } })
    await writeFile(join(root, 'apps/c/package.json'), original)
    const rust = await createLanguage(root, 'rust', 'Rust')
    assert.equal(rust.port, 5174)
    const pkg = JSON.parse(await readFile(join(rust.destination, 'package.json'), 'utf8'))
    assert.equal(pkg.name, '@apps/rust')
    assert.equal(pkg.devDependencies['@packages/theme'], 'workspace:*')
    assert.equal(pkg.devDependencies.vitepress, 'catalog:app')
    assert.match(pkg.scripts.dev, /--port 5174 --strictPort/)
    const config = await readFile(join(rust.destination, 'docs/.vitepress/config.mts'), 'utf8')
    assert.match(config, /Rust Fieldguide/)
    assert.ok(!config.includes('C99') && !config.includes('C Fieldguide'))
    assert.equal((await checkSite(join(rust.destination, 'docs'))).pages, 5)
    assert.equal(await readFile(join(root, 'apps/c/package.json'), 'utf8'), original)
    await assert.rejects(() => createLanguage(root, 'rust', 'Rust'), /already exists/)
    const cpp = await createLanguage(root, 'cpp', 'C++')
    assert.equal(cpp.port, 5175)
    assert.equal((await checkSite(join(cpp.destination, 'docs'))).pages, 5)
    await assert.rejects(() => createLanguage(root, '../escape', 'Escape'), /slug/)
    await assert.rejects(() => createLanguage(root, 'bad', 'Bad\nTitle'), /language name/)
    await writeFile(join(rust.destination, 'docs/broken.md'), '# Broken\n\n[Missing](/does-not-exist)\n')
    await assert.rejects(() => checkSite(join(rust.destination, 'docs')), /broken link/)
    await writeFile(join(rust.destination, 'docs/broken.md'), '# Correct\n\n[Learning](/learn/#learn-rust)\n')
    assert.equal((await checkSite(join(rust.destination, 'docs'))).pages, 6)
  } finally { await rm(root, { recursive: true, force: true }) }
})

test('shared config supplies defaults and preserves per-language overrides', () => {
  const input = { title: 'Rust Fieldguide', markdown: { lineNumbers: false }, themeConfig: { outline: { label: 'Contents' } } }
  const original = structuredClone(input)
  const config = defineFieldguideConfig(input)
  assert.equal(config.appearance, 'dark')
  assert.equal(config.cleanUrls, true)
  assert.equal(config.markdown.lineNumbers, false)
  assert.equal(config.themeConfig.search.provider, 'local')
  assert.equal(config.themeConfig.outline.label, 'Contents')
  assert.deepEqual(input, original)
})
