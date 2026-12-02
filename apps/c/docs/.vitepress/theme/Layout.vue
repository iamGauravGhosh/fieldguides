<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import catalog from '../catalog.json'

const DefaultLayout = DefaultTheme.Layout
const { page } = useData()
const section = computed(() => {
  const folder = page.value.relativePath.split('/')[0]
  return {
    learn: { name: 'Learn C', url: '/learn/', label: 'THE LEARNING PATH' },
    language: { name: 'Language', url: '/language/', label: 'LANGUAGE REFERENCE' },
    library: { name: 'Standard library', url: '/library/', label: 'LIBRARY REFERENCE' },
    gcc: { name: 'GCC & versions', url: '/gcc/standards', label: 'YOUR TOOLCHAIN' },
    recipes: { name: 'Recipes', url: '/recipes/', label: 'C IN PRACTICE' }
  }[folder] || { name: 'C Fieldguide', url: '/', label: 'ABOUT THE REFERENCE' }
})
const edition = computed(() => {
  const name = page.value.relativePath.replace(/^library\//, '').replace(/\.md$/, '')
  const header = page.value.relativePath.startsWith('library/') && catalog.headers.find(item => item.name === name)
  if (header) return `${header.since} onward`
  if (page.value.relativePath === 'language/c23.md') return 'C23'
  if (page.value.relativePath === 'language/advanced.md') return 'C11 and later'
  if (page.value.relativePath === 'gcc/extensions.md') return 'GNU C'
  return 'C99 first'
})
</script>

<template>
  <DefaultLayout>
    <template #doc-before><div class="cg-doc-context"><a :href="withBase(section.url)">{{ section.name }}</a><span>/</span><span>{{ edition }}</span></div></template>
  </DefaultLayout>
</template>
