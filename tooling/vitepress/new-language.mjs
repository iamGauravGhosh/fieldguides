import { mkdir, readFile, readdir, rename, rm, writeFile, access } from 'node:fs/promises'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'

export async function createLanguage(root, slug, language = slug) {
  if (!/^[a-z][a-z0-9-]{0,39}$/.test(slug || '')) throw new Error('Use a lowercase language slug, such as rust, cpp, or go.')
  if (!/^[\p{L}\p{N} +#.-]{1,60}$/u.test(language || '')) throw new Error('Use a short language name, such as Rust or C++.')
  await access(join(root, 'pnpm-workspace.yaml'))
  const apps = join(root, 'apps'), destination = join(apps, slug)
  await mkdir(apps, { recursive: true })
  try { await access(destination); throw new Error(`apps/${slug} already exists; nothing was overwritten.`) }
  catch (error) { if (error.code !== 'ENOENT') throw error }
  const usedPorts = new Set()
  for (const entry of await readdir(apps, { withFileTypes: true })) if (entry.isDirectory()) {
    try { usedPorts.add(JSON.parse(await readFile(join(apps, entry.name, 'package.json'), 'utf8')).fieldguide?.port) }
    catch (error) { if (error.code !== 'ENOENT') throw error }
  }
  let port = 5173
  while (usedPorts.has(port)) port++
  const title = `${language} Fieldguide`
  const packageJson = {
    name: `@apps/${slug}`, version: '0.0.0', private: true, type: 'module', fieldguide: { language, port },
    scripts: { dev: `vitepress dev docs --host 127.0.0.1 --port ${port} --strictPort`, build: 'vitepress build docs', preview: 'vitepress preview docs --host 127.0.0.1', check: 'fieldguide-check' },
    devDependencies: { '@packages/theme': 'workspace:*', '@tooling/vitepress': 'workspace:*', '@tooling/tsconfig': 'workspace:*', vitepress: 'catalog:app', vue: 'catalog:app' }
  }
  const files = {
    'package.json': `${JSON.stringify(packageJson, null, 2)}\n`,
    'tsconfig.json': `${JSON.stringify({ extends: '@tooling/tsconfig/base.json', include: ['docs/.vitepress/**/*.ts', 'docs/.vitepress/**/*.mts', 'docs/.vitepress/**/*.vue'] }, null, 2)}\n`,
    'docs/.vitepress/theme/index.ts': "import { createFieldguideTheme } from '@packages/theme'\nimport '@packages/theme/styles.css'\n\nexport default createFieldguideTheme()\n",
    'docs/.vitepress/config.mts': `import { defineFieldguideConfig } from '@tooling/vitepress'\n\nexport default defineFieldguideConfig({\n  title: ${JSON.stringify(title)},\n  description: ${JSON.stringify(`A practical ${language} language reference.`)},\n  themeConfig: {\n    nav: [{ text: 'Learn', link: '/learn/' }, { text: 'Language', link: '/language/' }, { text: 'Library', link: '/library/' }, { text: 'About', link: '/about' }],\n    sidebar: [{ text: ${JSON.stringify(language)}, items: [{ text: 'Learning path', link: '/learn/' }, { text: 'Language reference', link: '/language/' }, { text: 'Library reference', link: '/library/' }, { text: 'Coverage and sources', link: '/about' }] }]\n  }\n})\n`,
    'docs/index.md': `---\nlayout: home\ntitle: ${JSON.stringify(title)}\nhero:\n  name: ${JSON.stringify(title)}\n  text: Learn the language. Understand the details.\n  tagline: A new reference site. The documentation is being written.\n  actions:\n    - theme: brand\n      text: Start learning\n      link: /learn/\n    - theme: alt\n      text: Language reference\n      link: /language/\n---\n`,
    'docs/learn/index.md': `# Learn ${language}\n\nThis learning path is being written. Add complete examples, expected output, and explanations for beginners.\n\n[Language reference](/language/) · [Coverage and sources](/about)\n`,
    'docs/language/index.md': `# ${language} language reference\n\nThe language reference is being written. Document syntax, semantics, version differences, pitfalls, and best practices here.\n\n[Learning path](/learn/)\n`,
    'docs/library/index.md': `# ${language} library reference\n\nThe library reference is being written. Document inputs, outputs, errors, ownership, and practical examples here.\n\n[Coverage and sources](/about)\n`,
    'docs/about.md': `# Coverage and sources\n\nThis ${language} site is a scaffold. It does not yet provide a complete language or library reference. Add the supported versions, toolchains, coverage limits, and primary sources as documentation is written.\n`,
    'README.md': `# ${title}\n\nVitePress language-reference app in the Fieldguides workspace. This scaffold contains navigation and starter pages; language-specific documentation still needs to be written.\n\nFrom the workspace root:\n\n\`\`\`sh\npnpm install\npnpm --filter @apps/${slug} dev\npnpm --filter @apps/${slug} check\n\`\`\`\n\nThe dev server uses port ${port}. Theme and icons come from \`@packages/theme\`; common documentation defaults and checks come from \`@tooling/vitepress\`. Production builds run only in CI.\n`
  }
  const temporary = join(apps, `.new-${slug}-${randomUUID()}`)
  try {
    for (const [name, source] of Object.entries(files)) {
      const path = join(temporary, name)
      await mkdir(join(path, '..'), { recursive: true })
      await writeFile(path, source)
    }
    await rename(temporary, destination)
  } finally { await rm(temporary, { recursive: true, force: true }) }
  return { destination, port, packageName: packageJson.name }
}
