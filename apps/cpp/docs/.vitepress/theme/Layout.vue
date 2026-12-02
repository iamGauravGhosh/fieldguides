<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
const DefaultLayout = DefaultTheme.Layout
const { page } = useData()
const section = computed(() => ({ learn: 'Learn C++', language: 'Language reference', library: 'Standard library', gcc: 'GNU g++', recipes: 'Practical recipes' }[page.value.relativePath.split('/')[0]] || 'C++ Fieldguide'))
</script>
<template><DefaultLayout><template #doc-before><div class="cg-doc-context"><a :href="withBase('/')">C++ Fieldguide</a><span>/</span><span>{{ section }}</span></div></template></DefaultLayout></template>
