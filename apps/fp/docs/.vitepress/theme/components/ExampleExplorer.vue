<script setup>
import { computed, ref, watch } from 'vue'
import catalog from '../examples.json'

const props = defineProps({ initialLanguage: { type: String, default: 'haskell' }, compact: Boolean })
const language = ref(catalog.languages.some(item => item.id === props.initialLanguage) ? props.initialLanguage : 'haskell')
const exampleId = ref('pipeline')
const query = ref('')
const feedback = ref('')
const filtered = computed(() => catalog.examples.filter(item => `${item.title} ${item.summary} ${item.id}`.toLowerCase().includes(query.value.trim().toLowerCase())))
const current = computed(() => filtered.value.find(item => item.id === exampleId.value) || filtered.value[0])
const selectedLanguage = computed(() => catalog.languages.find(item => item.id === language.value))
watch(filtered, items => {
  if (items.length && !items.some(item => item.id === exampleId.value)) exampleId.value = items[0].id
})
const source = computed(() => current.value?.sources[language.value] || '')
const tokens = computed(() => source.value.split(/(\/\/[^\n]*|--[^\n]*|#[^\n]*|"(?:[^"\\]|\\.)*"|\b(?:const|return|static|int|void|if|else|auto|def|lambda|from|import|class|function|type|module|where|main|do|let)\b|\b\d+\b)/g).filter(Boolean).map(text => ({ text, kind: /^(\/\/|--|#)/.test(text) ? 'comment' : text.startsWith('"') ? 'string' : /^\d+$/.test(text) ? 'number' : /^(const|return|static|int|void|if|else|auto|def|lambda|from|import|class|function|type|module|where|main|do|let)$/.test(text) ? 'keyword' : '' })))
watch([source, language], () => { feedback.value = '' })
async function copySource() {
  const requestedSource = source.value
  try {
    await navigator.clipboard.writeText(requestedSource)
    if (source.value === requestedSource) feedback.value = 'Source copied.'
  } catch {
    if (source.value === requestedSource) feedback.value = 'Copy unavailable. Select the source below to copy it.'
  }
}
function clearSearch() { query.value = ''; exampleId.value = 'pipeline' }
</script>

<template>
  <section class="fp-explorer" aria-label="Compare complete examples">
    <div v-if="!compact" class="fp-explorer-controls">
      <label class="fp-search"><span>Find an example</span><input v-model="query" type="search" placeholder="Try composition or errors" /></label>
      <label class="fp-select"><span>Concept</span><select v-model="exampleId" :disabled="!filtered.length"><option v-for="item in filtered" :key="item.id" :value="item.id">{{ item.title }}</option></select></label>
    </div>
    <template v-if="current">
      <div class="fp-language-buttons" aria-label="Example language">
        <button v-for="item in catalog.languages" :key="item.id" type="button" :aria-pressed="language === item.id" @click="language = item.id">{{ item.name }}</button>
      </div>
      <div class="fp-source-meta"><span>{{ selectedLanguage.file }}</span><span>{{ selectedLanguage.baseline }}</span><button type="button" @click="copySource">Copy source</button></div>
      <div class="fp-source-scroll" tabindex="0" :aria-label="`${selectedLanguage.name} source for ${current.title}`"><pre><code><span v-for="(token, index) in tokens" :key="index" :class="token.kind ? `fp-token-${token.kind}` : undefined">{{ token.text }}</span></code></pre></div>
      <div class="fp-expected"><span>EXPECTED OUTPUT</span><pre>{{ current.outputs?.[language] ?? current.output }}</pre></div>
      <p class="fp-feedback" role="status">{{ feedback }}</p>
      <template v-if="!compact">
        <p class="fp-example-note">{{ current.notes[language] }}</p>
        <div class="fp-run-command"><span>Run locally after saving as {{ selectedLanguage.file }}</span><code>{{ selectedLanguage.command }}</code></div>
        <p class="fp-example-note">The source and expected output are fixed examples. This browser does not execute these programs.</p>
      </template>
    </template>
    <div v-else class="fp-empty" role="status"><p>No examples match “{{ query }}”. Try a concept such as map or recursion.</p><button type="button" class="fp-button" @click="clearSearch">Clear search</button></div>
  </section>
</template>
