<script setup>
import { computed, ref } from 'vue'
import { parseInput, tracePipeline } from '../pipeline.mjs'
const input = ref('1, 2, 3, 4, 5, 6')
const keepEven = ref(true)
const square = ref(true)
const parsed = computed(() => parseInput(input.value))
const trace = computed(() => tracePipeline(parsed.value.values, keepEven.value, square.value))
const format = values => `[${values.join(', ')}]`
function preset(value) { input.value = value; keepEven.value = true; square.value = true }
</script>

<template>
  <section class="fp-lab" aria-label="Interactive collection pipeline">
    <label class="fp-lab-input" for="pipeline-input">Input collection <span>Whole numbers, separated by commas</span></label>
    <input id="pipeline-input" v-model="input" type="text" :aria-invalid="Boolean(parsed.error)" :aria-describedby="parsed.error ? 'pipeline-error' : 'pipeline-help'" spellcheck="false" autocomplete="off" />
    <p id="pipeline-help" class="fp-lab-help">Up to 24 integers, from -100 to 100. Leave blank for an empty collection.</p>
    <div class="fp-presets" aria-label="Example inputs"><button type="button" @click="preset('1, 2, 3, 4, 5, 6')">Default</button><button type="button" @click="preset('-2, -1, 0, 3')">With negatives</button><button type="button" @click="preset('1, 3, 5')">Only odd</button><button type="button" @click="preset('')">Empty</button></div>
    <div class="fp-lab-switches"><label><input v-model="keepEven" type="checkbox" /> Filter even numbers</label><label><input v-model="square" type="checkbox" /> Map to squares</label></div>
    <p v-if="parsed.error" id="pipeline-error" class="fp-lab-error" role="alert">{{ parsed.error }}</p>
    <div v-else class="fp-trace" aria-live="polite" aria-atomic="true">
      <div><span>INPUT</span><code>{{ format(trace.input) }}</code><small>Original values</small></div>
      <div :class="{ 'fp-stage-skipped': !keepEven }"><span>FILTER</span><code>{{ format(trace.selected) }}</code><small>{{ keepEven ? 'Keep n % 2 === 0' : 'Skipped; pass values through' }}</small></div>
      <div :class="{ 'fp-stage-skipped': !square }"><span>MAP</span><code>{{ format(trace.mapped) }}</code><small>{{ square ? 'Each n becomes n × n' : 'Skipped; pass values through' }}</small></div>
      <div class="fp-trace-result"><span>FOLD</span><strong>{{ trace.total }}</strong><small>Sum, starting at 0</small></div>
    </div>
  </section>
</template>
