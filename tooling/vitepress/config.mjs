import { defineConfig } from 'vitepress'

export function defineFieldguideConfig({ themeConfig = {}, markdown = {}, ...config }) {
  return defineConfig({
    lang: 'en-US', appearance: 'dark', cleanUrls: true,
    ...config,
    markdown: { lineNumbers: true, ...markdown },
    themeConfig: {
      search: { provider: 'local', options: { detailedView: true } },
      outline: { level: 2, label: 'In this guide' },
      docFooter: { prev: 'Previous guide', next: 'Keep learning' },
      ...themeConfig
    }
  })
}
