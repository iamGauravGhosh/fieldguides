<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import catalog from '../../catalog.json'
import languageCatalog from '../../language-catalog.json'
import { editions, filterReference } from '../reference.mjs'
import Icon from '@packages/theme/Icon.vue'
const props = defineProps({ compact: Boolean, symbols: Boolean, language: Boolean })
const query = ref('')
const category = ref('All topics')
const version = ref('C99')
const page = ref(1)
const categories = props.language
  ? ['All topics', 'Types & declarations', 'Expressions', 'Control flow', 'Functions & modules', 'Memory & lifetime', 'Preprocessing']
  : ['All topics', 'Input & output', 'Text & strings', 'Memory & utilities', 'Numbers & math', 'System & time', 'Concurrency', 'Types & macros']
const source = computed(() => {
  const items = props.language ? languageCatalog.entries : props.symbols ? catalog.symbols : catalog.headers
  if (!props.compact) return items
  const names = props.language
    ? ['typedef', 'const', 'sizeof', 'static', 'function pointers', 'initialization', 'restrict', 'struct']
    : ['printf', 'malloc', 'strtol', 'memcpy', 'strlen', 'fgets', 'realloc', 'sqrt']
  const featured = names.map(name => items.find(item => item.name === name)).filter(Boolean)
  return [...featured, ...items.filter(item => !featured.includes(item))]
})
const matches = computed(() => filterReference(source.value, query.value, category.value, version.value))
const limit = computed(() => props.compact ? 8 : 60 * page.value)
const visible = computed(() => matches.value.slice(0, limit.value))
function reset() { query.value = ''; category.value = 'All topics'; version.value = 'C99'; page.value = 1 }
</script>

<template>
  <div class="reference-explorer">
    <div class="explorer-controls">
      <label class="search-input"><Icon name="search" /><span class="sr-only">Search {{ language ? 'language features' : symbols ? 'symbols' : 'headers' }}</span><input v-model="query" :placeholder="language ? 'Find a keyword or language feature…' : symbols ? 'Find a function, macro, or type…' : 'Find a header or topic…'" type="search" @input="page = 1"></label>
      <label class="select-wrap"><span class="sr-only">Filter by C version, including earlier editions</span><select v-model="version" @change="page = 1"><option>All versions</option><option v-for="edition in editions" :key="edition" :value="edition">Through {{ edition }}</option></select></label>
    </div>
    <div class="filter-chips" aria-label="Filter by topic"><button v-for="name in categories" :key="name" type="button" :aria-pressed="category === name" :class="{ selected: category === name }" @click="category = name; page = 1">{{ name }}</button></div>
    <p class="result-count" role="status">{{ matches.length }} {{ language ? 'language entries' : symbols ? 'symbols' : 'headers' }}{{ query ? ` matching “${query}”` : '' }}<span v-if="version !== 'All versions'"> · introduced in {{ version }} or earlier</span></p>
    <div :class="['reference-results', { 'symbol-results': symbols || language }]">
      <a v-for="item in visible" :key="`${item.header || item.kind || ''}/${item.name}`" :href="withBase(item.url)" class="reference-result"><div class="result-title"><code>{{ language || symbols ? item.name : `<${item.name}.h>` }}</code><span class="version-pill">{{ item.since }}</span></div><p>{{ item.summary }}</p><span class="result-meta">{{ language ? item.kind : symbols ? `<${item.header}.h>` : item.category }}</span></a>
    </div>
    <div v-if="!matches.length" class="empty-results"><strong>No matches yet.</strong><p>{{ language ? 'Try “typedef”, “static”, or a different C version.' : 'Try “string”, “printf”, or a different C version.' }}</p><button class="action-secondary" @click="reset">Clear filters</button></div>
    <button v-if="!compact && visible.length < matches.length" class="load-more" @click="page++">Show more ({{ matches.length - visible.length }} remaining)</button>
    <a v-if="compact && matches.length > visible.length" class="more-results" :href="withBase(language ? '/language/symbols' : '/library/')">{{ language ? 'Explore the language index' : `Explore all ${catalog.headers.length} standard headers` }}</a>
  </div>
</template>
