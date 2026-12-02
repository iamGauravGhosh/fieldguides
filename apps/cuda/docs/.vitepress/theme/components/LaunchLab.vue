<script setup>
import { computed, ref } from 'vue'
import { launchModel } from '../reference.mjs'
const elements = ref(19)
const threads = ref(8)
const model = computed(() => launchModel(elements.value, threads.value))
</script>

<template>
  <section class="cu-lab" aria-label="Explore thread indexing">
    <div class="cu-lab-heading"><span class="cu-eyebrow">TRY THE MENTAL MODEL</span><h3>One thread. One array element.</h3><p>Change the input. See why the bounds check matters.</p></div>
    <div class="cu-lab-controls">
      <label>Array elements <input v-model="elements" type="number" min="1" max="4096" step="1"></label>
      <label>Threads per block <select v-model.number="threads"><option v-for="n in [8, 16, 32, 64, 128, 256]" :key="n" :value="n">{{ n }}</option></select></label>
    </div>
    <p class="cu-lab-formula"><code>kernel&lt;&lt;&lt;{{ model.blocks }}, {{ model.threads }}&gt;&gt;&gt;(..., {{ model.elements }})</code></p>
    <div class="cu-thread-grid" aria-hidden="true"><span v-for="thread in model.preview" :key="thread.index" :class="{ guarded: !thread.active, alternate: thread.block % 2 }" :title="`Block ${thread.block}, thread ${thread.lane}, index ${thread.index}`">{{ thread.index }}</span></div>
    <p role="status" aria-live="polite"><strong>{{ model.blocks }} blocks · {{ model.launched }} threads</strong><br>{{ model.elements }} handle an element; {{ model.guarded }} skip it because <code>i &gt;= n</code>.</p>
    <p class="cu-note">{{ model.launched > 64 ? 'Showing the first 64 indices. ' : '' }}Alternating shading separates blocks. Striped cells are guarded threads. Inputs are clamped to 1–4,096 elements; this model does not execute CUDA.</p>
  </section>
</template>
