<script setup>
import { computed, nextTick, ref } from 'vue'
import { withBase } from 'vitepress'
import Icon from '@packages/theme/Icon.vue'
import catalog from '../../catalog.json'
import { samples, tokenize } from '../home-data.mjs'
import { filterEntries } from '../reference.mjs'

const active = ref(0), debug = ref(false), copied = ref(false), copyError = ref(false), query = ref('')
const example = computed(() => samples[active.value])
const tokens = computed(() => tokenize(example.value.code))
const command = computed(() => `nvcc -std=c++17 -arch=sm_75 ${debug.value ? '-g -G' : '-O2'} ${example.value.file} -o ${example.value.name}`)
const matches = computed(() => query.value.trim()
  ? filterEntries(catalog, query.value).slice(0, 6)
  : ['cudaMalloc', 'cudaMemcpy', '__syncthreads', 'thrust::sort', 'cub::DeviceReduce::Sum', 'cudaStreamCreateWithFlags'].map(name => catalog.find(item => item.name === name)))
function choose(index) { active.value = index; copied.value = false; copyError.value = false }
function setMode(value) { debug.value = value; copied.value = false; copyError.value = false }
async function copy() {
  copied.value = false; copyError.value = false
  try { await navigator.clipboard.writeText(command.value); copied.value = true }
  catch { copyError.value = true }
}
async function moveTab(event, index) {
  const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
  if (!delta && event.key !== 'Home' && event.key !== 'End') return
  event.preventDefault()
  const list = event.currentTarget?.parentElement
  choose(event.key === 'Home' ? 0 : event.key === 'End' ? samples.length - 1 : (index + delta + samples.length) % samples.length)
  await nextTick()
  list?.querySelectorAll('[role="tab"]')[active.value]?.focus()
}
const paths = [
  { icon: 'book', tag: 'START HERE', title: 'Your first GPU program.', text: 'Know a little C++? Learn what a kernel does, where your data lives, and how to check the answer.', link: '/learn/', action: 'Start learning', links: [['Set up your toolkit', '/learn/setup'], ['Your first kernel', '/learn/first-program'], ['Threads, blocks, and grids', '/learn/threads']] },
  { icon: 'braces', tag: 'THE LANGUAGE', title: 'Make parallel thinking click.', text: 'Understand the rules behind the code, from thread indexing and memory to synchronization and atomics.', link: '/language/', action: 'Explore the language', links: [['Map threads to data', '/language/indexing'], ['Understand memory spaces', '/language/memory-spaces'], ['Synchronize correctly', '/language/synchronization']] },
  { icon: 'terminal', tag: 'IN PRACTICE', title: 'Build something that works.', text: 'Put the pieces together with NVCC, complete programs, and habits that prevent common GPU bugs.', link: '/recipes/', action: 'Explore the recipes', links: [['NVCC essentials', '/nvcc/compiler'], ['Reduce an array', '/recipes/reduction'], ['Best practices', '/learn/best-practices']] }
]
</script>

<template>
  <main class="cu-home">
    <div class="cu-frame">
      <section class="cu-hero" aria-labelledby="cu-title">
        <div class="cu-intro">
          <div class="cu-eyebrow"><Icon name="chip" /> A FIELDGUIDE TO CUDA C++</div>
          <h1 id="cu-title">Think parallel.<br>Write with <span>confidence.</span></h1>
          <p class="cu-lead">CUDA, from first principles.<br> Clear explanations. Useful examples.<br> The details that make better GPU programs.</p>
          <div class="cu-actions"><a class="cu-button cu-button-primary" :href="withBase('/learn/')">Start learning CUDA</a><a class="cu-button" :href="withBase('/library/')">Explore the reference</a></div>
          <div class="cu-compiler">
            <div class="cu-compiler-heading"><span><Icon name="terminal" /> TRY IT WITH NVCC</span><div class="cu-modes" role="group" aria-label="Compiler mode"><button type="button" :aria-pressed="!debug" @click="setMode(false)">Release</button><button type="button" :aria-pressed="debug" @click="setMode(true)">Debug</button></div></div>
            <div class="cu-command"><span aria-hidden="true">$</span><code>{{ command }}</code><button type="button" :aria-label="copied ? 'Command copied' : 'Copy compile command'" @click="copy"><Icon :name="copied ? 'check' : 'copy'" /></button></div>
            <p v-if="copied || copyError" class="cu-copy-status" role="status">{{ copied ? 'Command copied.' : 'Select and copy the command above.' }}</p>
          </div>
          <a class="cu-target-note" :href="withBase('/nvcc/architectures')">C++17 · sm_75 example target · choose your GPU architecture</a>
        </div>
        <div class="cu-stage">
          <div class="cu-stage-caption"><span>CUDA IN A FEW LINES</span><span>READ · TRY · UNDERSTAND</span></div>
          <div class="cu-editor">
            <div class="cu-tabs" role="tablist" aria-label="Example topics"><button v-for="(item, index) in samples" :id="`cu-tab-${index}`" :key="item.name" type="button" role="tab" :aria-selected="active === index" aria-controls="cu-example" :tabindex="active === index ? 0 : -1" @click="choose(index)" @keydown="moveTab($event, index)">{{ item.title }}</button><Icon name="code" /></div>
            <div id="cu-example" role="tabpanel" :aria-labelledby="`cu-tab-${active}`" tabindex="0"><div class="cu-editor-file"><span>{{ example.file }}</span><span>CUDA C++</span></div><pre><code><span v-for="(token, index) in tokens" :key="index" :class="`cu-token-${token.kind}`">{{ token.text }}</span></code></pre><div class="cu-result"><span>PROGRAM OUTPUT</span><code>{{ example.output }}</code></div></div>
          </div>
          <a class="cu-example-link" :href="withBase(example.link)">Understand this example <span>Read the guide</span></a>
          <p class="cu-stage-note">Code excerpt. The guide includes the complete program and error-checking helper.</p>
        </div>
      </section>

      <nav class="cu-reference-rail" aria-label="Reference shortcuts"><a :href="withBase('/language/')"><Icon name="braces" /><div><strong>The GPU model, explained</strong><span>Threads, memory, and how they work together</span></div></a><a :href="withBase('/library/symbols')"><Icon name="grid" /><div><strong>{{ catalog.length }} operations indexed</strong><span>Find the right tool for the problem</span></div></a><a :href="withBase('/nvcc/')"><Icon name="chip" /><div><strong>Made for NVIDIA NVCC</strong><span>Compile, debug, and understand the result</span></div></a></nav>

      <section class="cu-learning" aria-labelledby="cu-learning-title"><header class="cu-section-heading"><div><span class="cu-eyebrow">FIND YOUR STARTING POINT</span><h2 id="cu-learning-title">Parallel code worth understanding.</h2></div><p>Build a foundation. Look up a detail.<br>Come back when you need it.</p></header><div class="cu-paths"><article v-for="path in paths" :key="path.tag"><div class="cu-path-tag"><Icon :name="path.icon" /><span>{{ path.tag }}</span></div><h3>{{ path.title }}</h3><p>{{ path.text }}</p><ul><li v-for="[text, link] in path.links" :key="link"><a :href="withBase(link)">{{ text }}</a></li></ul><a class="cu-path-action" :href="withBase(path.link)">{{ path.action }}</a></article></div></section>

      <section class="cu-library" aria-labelledby="cu-library-title"><div class="cu-library-intro"><span class="cu-eyebrow">THE RUNTIME &amp; LIBRARIES</span><h2 id="cu-library-title">Good tools.<br>Clearly documented.</h2><p>What it does. When to use it. What to watch out for. Find the memory operations, algorithms, and primitives that belong in your next program.</p><a class="cu-text-link" :href="withBase('/library/symbols')">Browse all documented APIs</a><a class="cu-coverage-link" :href="withBase('/about')">Coverage and sources</a></div><div class="cu-library-browser"><label class="cu-quick-search"><Icon name="search" /><span class="sr-only">Find a CUDA feature or API</span><input v-model="query" type="search" placeholder="Find an API or topic…"></label><p class="sr-only" role="status" aria-live="polite">{{ matches.length }} suggested operations</p><div class="cu-library-results"><a v-for="item in matches" :key="item.name" :href="withBase(item.url)"><div><code>{{ item.name }}</code><span>{{ item.group }}</span></div><p>{{ item.summary }}</p></a></div><div v-if="!matches.length" class="cu-no-results"><p>No matching operations.</p><button type="button" @click="query = ''">Clear search</button></div></div></section>

      <section class="cu-bottom-cta"><div><span class="cu-eyebrow">YOUR NEXT STEP</span><h2>Write it. Check it. Understand it.</h2><p>Start with one small kernel. Build from there.</p></div><a class="cu-button cu-button-primary" :href="withBase('/learn/first-program')">Your first CUDA program</a></section>
      <footer class="cu-footer"><a class="cu-wordmark" :href="withBase('/')"><Icon name="chip" /><span>CUDA</span> FIELDGUIDE</a><p>A practical reference for CUDA C++.</p><nav aria-label="Footer"><a :href="withBase('/about')">About &amp; sources</a><a :href="withBase('/learn/best-practices')">Best practices</a></nav></footer>
    </div>
  </main>
</template>
