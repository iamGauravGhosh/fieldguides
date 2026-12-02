<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import catalog from '../../catalog.json'
import { filterEntries } from '../reference.mjs'
const props = defineProps({ modules: Boolean })
const query = ref('')
const selectedModule = ref('')
const scope = ref('')
const limit = ref(40)
const matches = computed(() => filterEntries(props.modules ? catalog.modules : catalog.symbols, query.value, selectedModule.value, scope.value))
const visible = computed(() => matches.value.slice(0, limit.value))
function reset() { query.value = ''; selectedModule.value = ''; scope.value = ''; limit.value = 40 }
</script>

<template>
  <section class="hs-explorer" :aria-label="modules ? 'Module browser' : 'Symbol browser'">
    <div class="hs-filters">
      <label class="hs-search">Search {{ modules ? 'modules' : 'symbols' }}
        <input v-model="query" type="search" :placeholder="modules ? 'Try lists, files, foreign…' : 'Try map, foldl\', readMaybe, Ptr…'" @input="limit = 40">
      </label>
      <label v-if="!modules">Module
        <select v-model="selectedModule" @change="limit = 40">
          <option value="">All modules</option>
          <option v-for="item in catalog.modules" :key="item.name">{{ item.name }}</option>
        </select>
      </label>
      <label>Module family
        <select v-model="scope" @change="limit = 40">
          <option value="">All module families</option>
          <option value="Haskell 2010">Haskell 2010 Report modules</option>
          <option value="Modern base">Additional modern base modules</option>
        </select>
      </label>
    </div>
    <p role="status" aria-live="polite" class="hs-count">{{ matches.length }} {{ modules ? 'modules' : 'symbols' }} found · {{ visible.length }} shown</p>
    <div class="hs-results">
      <a v-for="item in visible" :key="`${item.module || ''}/${item.name}`" :href="withBase(item.url)" class="hs-result">
        <div><code>{{ item.name }}</code><span>{{ item.module || item.package }}</span></div>
        <p>{{ item.summary }}</p>
      </a>
    </div>
    <div v-if="!matches.length" class="hs-empty"><p>No results. Try a shorter name, a purpose such as “parse”, or another module.</p><button type="button" @click="reset">Clear filters</button></div>
    <button v-if="visible.length < matches.length" class="hs-more" type="button" @click="limit += 40">Show 40 more</button>
    <p class="hs-index-note">Entries link to explained operation families. The module family filter identifies where a module is documented; a Report module can also contain clearly labeled modern additions.</p>
  </section>
</template>
