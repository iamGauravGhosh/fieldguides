<script setup>
import { computed, ref, nextTick } from 'vue'
import { withBase } from 'vitepress'
import Icon from '@packages/theme/Icon.vue'
import catalog from '../catalog.json'
import { examples, tokenize } from './home-data.mjs'
import { filterReference } from './reference.mjs'

const active = ref(0), edition = ref('C++20'), copied = ref(false), copyError = ref(false), query = ref('')
const example = computed(() => examples[active.value])
const tokens = computed(() => tokenize(example.value.code))
const executable = computed(() => example.value.file.replace('.cpp', ''))
const command = computed(() => `g++ -std=${edition.value.toLowerCase()} ${example.value.file} -o ${executable.value}`)
const matches = computed(() => {
  if (query.value.trim()) return filterReference(catalog.headers, query.value).slice(0, 6)
  return ['vector', 'string', 'algorithm', 'memory', 'ranges', 'thread'].map(name => catalog.headers.find(item => item.name === name))
})
async function copy() {
  copied.value = false; copyError.value = false
  try { await navigator.clipboard.writeText(command.value); copied.value = true }
  catch { copyError.value = true }
}
function choose(index) { active.value = index; copied.value = false; copyError.value = false }
async function moveTab(event, index) {
  const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
  if (!delta && event.key !== 'Home' && event.key !== 'End') return
  event.preventDefault()
  const list = event.currentTarget?.parentElement
  choose(event.key === 'Home' ? 0 : event.key === 'End' ? examples.length - 1 : (index + delta + examples.length) % examples.length)
  await nextTick()
  list?.querySelectorAll('[role="tab"]')[active.value]?.focus()
}
const paths = [
  { icon: 'book', tag: 'START HERE', title: 'Your first line of C++.', text: 'No C experience needed. Go from hello world to a program you can call your own.', link: '/learn/', action: 'Start learning', links: [['Your first program', '/learn/first-program'], ['Values and input', '/learn/values-and-input'], ['Work with collections', '/learn/collections']] },
  { icon: 'braces', tag: 'THE LANGUAGE', title: 'Make the concepts click.', text: 'Understand the rules behind the code, from references and classes to templates and concepts.', link: '/language/', action: 'Explore the language', links: [['Classes and invariants', '/language/classes'], ['Copy, move, and lifetime', '/language/special-members'], ['Templates and concepts', '/language/concepts']] },
  { icon: 'terminal', tag: 'IN PRACTICE', title: 'Build something that works.', text: 'Put the pieces together with GNU g++, practical recipes, and habits that prevent common bugs.', link: '/recipes/', action: 'Explore the recipes', links: [['GNU g++ essentials', '/gcc/standards'], ['Parse input safely', '/recipes/parse-number'], ['Best practices', '/learn/best-practices']] }
]
</script>

<template>
  <main class="cpp-home">
    <div class="cpp-frame">
      <section class="cpp-hero" aria-labelledby="cpp-title">
        <div class="cpp-intro">
          <div class="cpp-eyebrow"><span class="cpp-emblem" aria-hidden="true">{+}</span> A FIELDGUIDE TO MODERN C++</div>
          <h1 id="cpp-title">Less guessing.<br>More <span>understanding.</span></h1>
          <p class="cpp-lead">C++, from first principles.<br> Clear explanations. Useful examples.<br> The details that make better programs.</p>
          <div class="cpp-actions"><a class="cpp-button cpp-button-primary" :href="withBase('/learn/')">Start learning C++</a><a class="cpp-button" :href="withBase('/library/')">Explore the reference</a></div>
          <div class="cpp-compiler">
            <div class="cpp-compiler-heading"><span><Icon name="terminal" /> TRY IT WITH GNU g++</span><div class="cpp-editions" role="group" aria-label="C++ standard"><button v-for="version in ['C++20', 'C++23']" :key="version" type="button" :aria-pressed="edition === version" @click="edition = version; copied = false">{{ version }}</button></div></div>
            <div class="cpp-command"><span aria-hidden="true">$</span><code>{{ command }}</code><button type="button" :aria-label="copied ? 'Command copied' : 'Copy compile command'" @click="copy"><Icon :name="copied ? 'check' : 'copy'" /></button></div>
            <p v-if="copied || copyError" class="cpp-copy-status" role="status">{{ copied ? 'Command copied.' : 'Select and copy the command above.' }}</p>
          </div>
        </div>
        <div class="cpp-stage">
          <div class="cpp-stage-caption"><span>C++ IN A FEW LINES</span><span>READ · TRY · UNDERSTAND</span></div>
          <div class="cpp-editor">
            <div class="cpp-tabs" role="tablist" aria-label="Example topics"><button v-for="(item, index) in examples" :id="`cpp-tab-${index}`" :key="item.name" type="button" role="tab" :aria-selected="active === index" aria-controls="cpp-example" :tabindex="active === index ? 0 : -1" @click="choose(index)" @keydown="moveTab($event, index)">{{ item.name }}</button><Icon name="code" /></div>
            <div id="cpp-example" role="tabpanel" :aria-labelledby="`cpp-tab-${active}`" tabindex="0"><div class="cpp-editor-file"><span>{{ example.file }}</span><span>{{ edition }}</span></div><pre><code><span v-for="(token, index) in tokens" :key="index" :class="`cpp-token-${token.kind}`">{{ token.text }}</span></code></pre><div class="cpp-result"><span>{{ example.resultLabel }}</span><code>{{ example.result }}</code></div></div>
          </div>
          <a class="cpp-example-link" :href="withBase(example.link)">Understand this example <span>Read the guide</span></a>
        </div>
      </section>
      <nav class="cpp-reference-rail" aria-label="Reference shortcuts"><a :href="withBase('/language/symbols')"><Icon name="braces" /><div><strong>The language, explained</strong><span>Keywords, concepts, and how they work</span></div></a><a :href="withBase('/library/')"><Icon name="grid" /><div><strong>{{ catalog.headers.length }} standard headers indexed</strong><span>Find the right tool for the problem</span></div></a><a :href="withBase('/gcc/standards')"><Icon name="chip" /><div><strong>Made for GNU g++</strong><span>C++20 first, C++23 when you need it</span></div></a></nav>
      <section class="cpp-learning" aria-labelledby="cpp-learning-title"><header class="cpp-section-heading"><div><span class="cpp-eyebrow">FIND YOUR STARTING POINT</span><h2 id="cpp-learning-title">A language worth understanding.</h2></div><p>Build a foundation. Look up a detail.<br>Come back when you need it.</p></header><div class="cpp-paths"><article v-for="path in paths" :key="path.tag"><div class="cpp-path-tag"><Icon :name="path.icon" /><span>{{ path.tag }}</span></div><h3>{{ path.title }}</h3><p>{{ path.text }}</p><ul><li v-for="[text, link] in path.links" :key="link"><a :href="withBase(link)">{{ text }}</a></li></ul><a class="cpp-path-action" :href="withBase(path.link)">{{ path.action }}</a></article></div></section>
      <section class="cpp-library" aria-labelledby="cpp-library-title"><div class="cpp-library-intro"><span class="cpp-eyebrow">THE STANDARD LIBRARY</span><h2 id="cpp-library-title">Good tools.<br> Clearly documented.</h2><p>What it does. When to use it. What to watch out for. Find the types and functions that belong in your next program.</p><a class="cpp-text-link" :href="withBase('/library/symbols')">Browse all documented APIs</a><a class="cpp-coverage-link" :href="withBase('/about')">Coverage and sources</a></div><div class="cpp-library-browser"><label class="cpp-quick-search"><Icon name="search" /><span class="sr-only">Find a standard library header</span><input v-model="query" type="search" placeholder="Find a header or topic…"></label><p class="sr-only" role="status">{{ matches.length }} suggested headers</p><div class="cpp-library-results"><a v-for="item in matches" :key="item.name" :href="withBase(item.url)"><div><code>&lt;{{ item.name }}&gt;</code><span>{{ item.since }}</span></div><p>{{ item.summary }}</p></a></div><div v-if="!matches.length" class="cpp-no-results"><p>No matching headers.</p><button type="button" @click="query = ''">Clear search</button></div></div></section>
      <section class="cpp-bottom-cta"><div><span class="cpp-eyebrow">YOUR NEXT STEP</span><h2>Write it. Run it. Understand it.</h2><p>Start with one small program. Build from there.</p></div><a class="cpp-button cpp-button-primary" :href="withBase('/learn/first-program')">Your first C++ program</a></section>
      <footer class="cpp-footer"><a class="cpp-wordmark" :href="withBase('/')"><span aria-hidden="true">C<span class="cpp-wordmark-plus">++</span></span> FIELDGUIDE</a><p>A practical reference for modern C++.</p><nav aria-label="Footer"><a :href="withBase('/about')">About &amp; sources</a><a :href="withBase('/learn/best-practices')">Best practices</a></nav></footer>
    </div>
  </main>
</template>
