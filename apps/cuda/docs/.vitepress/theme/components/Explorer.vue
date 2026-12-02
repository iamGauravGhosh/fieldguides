<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import catalog from '../../catalog.json'
import { filterEntries } from '../reference.mjs'
const query = ref('')
const group = ref('')
const limit = ref(30)
const groups = [...new Set(catalog.map(entry => entry.group))]
const matches = computed(() => filterEntries(catalog, query.value, group.value))
const visible = computed(() => matches.value.slice(0, limit.value))
function reset() { query.value = ''; group.value = ''; limit.value = 30 }
</script>

<template>
  <section class="cu-explorer" aria-label="CUDA feature and API explorer">
    <div class="cu-filters">
      <label>Search features and APIs
        <input v-model="query" type="search" placeholder="Try cudaMemcpy, sort, shared memory…" @input="limit = 30">
      </label>
      <label>Reference area
        <select v-model="group" @change="limit = 30">
          <option value="">All areas</option>
          <option v-for="area in groups" :key="area" :value="area">{{ area }}</option>
        </select>
      </label>
    </div>
    <p class="cu-count" role="status" aria-live="polite">{{ matches.length }} entries found · {{ visible.length }} shown</p>
    <ul class="cu-results">
      <li v-for="entry in visible" :key="entry.name">
        <a :href="withBase(entry.url)"><span><code>{{ entry.name }}</code><small>{{ entry.group }}</small></span><p>{{ entry.summary }}</p></a>
      </li>
    </ul>
    <div v-if="!matches.length" class="cu-empty"><p>No matching entries. Try a shorter name, a task, or another area.</p><button type="button" @click="reset">Clear filters</button></div>
    <button v-if="visible.length < matches.length" type="button" class="cu-more" @click="limit += 30">Show more entries</button>
  </section>
</template>
