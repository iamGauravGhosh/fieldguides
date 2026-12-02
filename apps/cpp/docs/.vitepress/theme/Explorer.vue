<script setup>
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import catalog from '../catalog.json'
import language from '../language-catalog.json'
import { editions, filterReference } from './reference.mjs'
import Icon from '@packages/theme/Icon.vue'
const props = defineProps({ mode: { type: String, default: 'headers' } })
const query = ref(''), category = ref('All topics'), edition = ref('All editions'), limit = ref(30)
const items = computed(() => props.mode === 'language' ? language : props.mode === 'symbols' ? catalog.symbols : catalog.headers)
const categories = computed(() => ['All topics', ...new Set(items.value.map(item => item.category))])
const results = computed(() => filterReference(items.value, query.value, category.value, edition.value))
const visible = computed(() => results.value.slice(0, limit.value))
watch([query, category, edition], () => { limit.value = 30 })
function reset() { query.value = ''; category.value = 'All topics'; edition.value = 'All editions' }
</script>
<template>
  <section class="reference-explorer" :aria-label="`${mode} explorer`">
    <div class="explorer-controls">
      <label class="search-input"><Icon name="search" /><span class="sr-only">Search {{ mode }}</span><input v-model="query" type="search" :placeholder="mode === 'headers' ? 'Find a header or topic…' : 'Find a name or purpose…'"></label>
      <label class="select-wrap"><span class="sr-only">Filter by introduction edition</span><select v-model="edition"><option>All editions</option><option v-for="version in editions" :key="version" :value="version">Through {{ version }}</option></select></label>
    </div>
    <div class="filter-chips" aria-label="Filter by topic"><button v-for="topic in categories" :key="topic" type="button" :aria-pressed="category === topic" :class="{ selected: category === topic }" @click="category = topic">{{ topic }}</button></div>
    <p class="result-count" role="status">{{ results.length }} results · {{ edition === 'All editions' ? 'All introduction editions' : `Introduced through ${edition}` }}</p>
    <div :class="['reference-results', { 'symbol-results': mode !== 'headers' }]"><a v-for="item in visible" :key="item.name" :href="withBase(item.url)" class="reference-result"><div class="result-title"><code>{{ mode === 'headers' ? `<${item.name}>` : item.name }}</code><span class="version-pill">{{ item.since }}</span></div><p>{{ item.summary }}</p><span class="result-meta">{{ item.header ? `<${item.header}>` : item.category }}</span></a></div>
    <div v-if="!results.length" class="empty-results"><strong>No matching entries.</strong><p>Try a shorter name, another topic, or all editions.</p><button type="button" class="action-secondary" @click="reset">Clear filters</button></div>
    <button v-if="visible.length < results.length" type="button" class="load-more" @click="limit += 30">Show more ({{ results.length - visible.length }} remaining)</button>
  </section>
</template>
