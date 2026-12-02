import { defineFieldguideConfig } from '@tooling/vitepress'
import navigation from './navigation.json'

const labels: Record<string, string> = {
  learn: 'Learn CUDA', language: 'Language', runtime: 'Runtime API',
  library: 'Libraries', nvcc: 'NVCC & tools', recipes: 'Recipes'
}
export default defineFieldguideConfig({
  title: 'CUDA Fieldguide',
  description: 'CUDA C++, clearly explained. Practical NVCC guides, complete examples, runtime and core-library references, and GPU best practices.',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]],
  themeConfig: {
    siteTitle: 'CUDA', logo: '/favicon.svg',
    nav: [
      { text: 'Learn', link: '/learn/' },
      { text: 'Language', link: '/language/' },
      { text: 'Runtime', link: '/runtime/' },
      { text: 'Libraries', link: '/library/' },
      { text: 'NVCC', link: '/nvcc/' },
      { text: 'Recipes', link: '/recipes/' }
    ],
    sidebar: [
      ...Object.entries(navigation).map(([key, items]) => ({ text: labels[key], collapsed: false, items })),
      { text: 'About this guide', items: [{ text: 'Coverage, versions & sources', link: '/about' }] }
    ],
    footer: { message: 'An independent guide to CUDA C++. Learn the model. Write it clearly. Check the result.' }
  }
})
