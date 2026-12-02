import { readFile, readdir, access } from 'node:fs/promises'
import { resolve, relative, dirname, extname, join } from 'node:path'
import { createMarkdownRenderer } from 'vitepress'

export async function checkSite(directory) {
  const root = resolve(directory), pages = new Map(), failures = []
  async function walk(folder) {
    for (const entry of await readdir(folder, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || ['node_modules', 'public'].includes(entry.name)) continue
      const file = join(folder, entry.name)
      if (entry.isDirectory()) await walk(file)
      else if (entry.name.endsWith('.md')) pages.set(file, await readFile(file, 'utf8'))
    }
  }
  await walk(root)
  if (!pages.has(join(root, 'index.md'))) throw new Error('Missing docs/index.md')
  const renderer = await createMarkdownRenderer(root)
  const rendered = new Map([...pages].map(([file, source]) => [file, renderer.render(source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, ''))]))
  const anchors = new Map([...rendered].map(([file, html]) => [file, new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]))]))
  let links = 0
  for (const [file, html] of rendered) for (const match of html.matchAll(/\bhref="([^"]+)"/g)) {
    const href = match[1]
    if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(href)) continue
    links++
    const [pathname, hash] = href.split('#'), path = decodeURIComponent(pathname.split('?')[0])
    const sourcePath = path.replace(/\.html$/, '.md')
    let target = path ? resolve(path.startsWith('/') ? root : dirname(file), sourcePath.replace(/^\//, '')) : file
    if (relative(root, target).startsWith('..')) { failures.push(`${relative(root, file)}: link escapes docs: ${href}`); continue }
    if (!extname(target)) target = join(target, 'index.md')
    if (!pages.has(target) && !extname(path)) target = resolve(path.startsWith('/') ? root : dirname(file), `${path.replace(/^\//, '').replace(/\/$/, '')}.md`)
    if (pages.has(target)) {
      if (hash && !anchors.get(target).has(decodeURIComponent(hash))) failures.push(`${relative(root, file)}: missing anchor ${href}`)
    } else {
      try { await access(path.startsWith('/') ? join(root, 'public', path.slice(1)) : target) }
      catch { failures.push(`${relative(root, file)}: broken link ${href}`) }
    }
  }
  if (failures.length) throw new Error(failures.join('\n'))
  return { pages: pages.size, links }
}
