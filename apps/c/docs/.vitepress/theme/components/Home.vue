<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'
import { examples, tokenizeC } from '../home-data.mjs'
import Icon from '@packages/theme/Icon.vue'
import HeroSculpture from './HeroSculpture.vue'

const editions = [
  { name: 'C99', flag: 'c99' },
  { name: 'C11', flag: 'c11' },
  { name: 'C23', flag: 'c23' }
]
const edition = ref(0)
const copied = ref(false)
const copyError = ref(false)
const commandElement = ref(null)
const command = computed(() => `gcc -std=${editions[edition.value].flag} -Wall -Wextra hello.c -o hello`)
const example = examples[0]
const code = tokenizeC(example.code)
let timer

function chooseEdition(index) {
  edition.value = index
  copied.value = false
  copyError.value = false
}
async function navigateEditions(event) {
  const target = event.currentTarget
  const count = editions.length
  const index = event.key === 'ArrowRight' ? (edition.value + 1) % count
    : event.key === 'ArrowLeft' ? (edition.value + count - 1) % count
    : event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : null
  if (index === null) return
  event.preventDefault()
  chooseEdition(index)
  await nextTick()
  target.querySelector(`#edition-${editions[index].flag}`)?.focus()
}
async function copyCommand() {
  try {
    await navigator.clipboard.writeText(command.value)
    copied.value = true
    copyError.value = false
    clearTimeout(timer)
    timer = setTimeout(() => { copied.value = false }, 2000)
  } catch {
    copyError.value = true
    commandElement.value?.focus()
  }
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="cg-home">
    <section class="cg-hero cg-frame" aria-labelledby="home-heading">
      <div class="cg-hero-copy">
        <div class="cg-hero-intro">
          <span class="cg-eyebrow">THE C99 FIELDGUIDE</span>
          <h1 id="home-heading">C, clearly<br>explained.</h1>
          <p>A practical guide to the language and its standard library. Learn the fundamentals, understand the details, and write C with confidence.</p>
          <div class="cg-actions">
            <a class="cg-button cg-primary" :href="withBase('/learn/first-program')">Start learning</a>
            <a class="cg-button cg-secondary" :href="withBase('/language/symbols')">Explore the reference</a>
          </div>
        </div>
        <div class="cg-compiler">
          <div class="cg-compiler-top">
            <span>COMPILE WITH GCC</span>
            <div role="tablist" aria-label="Select C standard" @keydown="navigateEditions">
              <button v-for="(item, index) in editions" :id="`edition-${item.flag}`" :key="item.flag" type="button" role="tab" :aria-selected="edition === index" :tabindex="edition === index ? 0 : -1" aria-controls="compiler-command" @click="chooseEdition(index)">{{ item.name }}</button>
            </div>
          </div>
          <div id="compiler-command" class="cg-command" role="tabpanel" :aria-labelledby="`edition-${editions[edition].flag}`">
            <span aria-hidden="true">$</span><code ref="commandElement" tabindex="0">{{ command }}</code>
            <button type="button" :aria-label="copied ? 'GCC command copied' : 'Copy GCC command'" @click="copyCommand"><Icon :name="copied ? 'check' : 'copy'" /></button>
          </div>
          <p v-if="copyError" class="cg-copy-error" role="status">Select the command to copy it manually.</p>
          <span class="sr-only" role="status">{{ copied ? 'GCC command copied to clipboard.' : '' }}</span>
        </div>
      </div>
      <div class="cg-hero-art">
        <HeroSculpture />
      </div>
    </section>

    <div class="cg-coverage cg-frame" aria-label="Reference coverage">
      <span>Built for learning. Useful for looking things up.</span>
      <a :href="withBase('/language/symbols')">37 C99 keywords</a>
      <a :href="withBase('/library/')">31 standard headers</a>
      <a :href="withBase('/gcc/standards')">C90–C23 notes</a>
    </div>

    <section class="cg-frame cg-section" aria-labelledby="paths-heading">
      <header class="cg-section-heading"><h2 id="paths-heading">Find your way through C.</h2><p>A clear starting point, wherever you are.</p></header>
      <div class="cg-paths">
        <article>
          <Icon name="book" /><h3>Learn the language.</h3><p>Build your understanding one idea at a time, with complete programs you can change and run.</p>
          <ul><li><a :href="withBase('/learn/first-program')">Your first C program</a></li><li><a :href="withBase('/language/typedef')">Types and typedef</a></li><li><a :href="withBase('/language/pointers')">Pointers and ownership</a></li></ul>
          <a class="cg-text-link" :href="withBase('/learn/')">Follow the learning path</a>
        </article>
        <article>
          <Icon name="braces" /><h3>Know the contract.</h3><p>Look up a function and understand its inputs, return values, ownership, and failure cases.</p>
          <ul class="cg-function-links"><li><a :href="withBase('/library/stdio')"><code>&lt;stdio.h&gt;</code><span>Streams and files</span></a></li><li><a :href="withBase('/library/stdlib')"><code>&lt;stdlib.h&gt;</code><span>Memory and utilities</span></a></li><li><a :href="withBase('/library/string')"><code>&lt;string.h&gt;</code><span>Strings and bytes</span></a></li></ul>
          <a class="cg-text-link" :href="withBase('/library/symbols')">Browse the standard library</a>
        </article>
        <article>
          <Icon name="terminal" /><h3>Put it into practice.</h3><p>Bring the pieces together. Organize your code, work with GCC, and build something useful.</p>
          <ul><li><a :href="withBase('/learn/multiple-files')">Headers and multiple files</a></li><li><a :href="withBase('/gcc/tooling')">Compiler warnings and debugging</a></li><li><a :href="withBase('/recipes/')">Practical C99 recipes</a></li></ul>
          <a class="cg-text-link" :href="withBase('/learn/project-layout')">Build your first project</a>
        </article>
      </div>
    </section>

    <section class="cg-example cg-frame" aria-labelledby="example-heading">
      <div class="cg-example-explanation">
        <span class="cg-eyebrow">LESS GUESSWORK. MORE UNDERSTANDING.</span>
        <h2 id="example-heading">See the code.<br>Understand the idea.</h2>
        <p>A pointer gives you another way to refer to an object. When you write through the pointer, you change that same object.</p>
        <div class="cg-pointer-model"><code>pointer</code><span aria-label="refers to"></span><div><small>answer</small><strong>42</strong></div></div>
        <p class="cg-example-note">In this example, <code>*pointer</code> and <code>answer</code> access the same int.</p>
        <a class="cg-text-link" :href="withBase('/language/pointers')">Read the guide to pointers</a>
      </div>
      <div class="cg-example-code">
        <div class="cg-file"><Icon name="code" /><span>{{ example.file }}</span><span>C99</span></div>
        <pre><code><span v-for="(line, index) in code" :key="index" :class="['cg-code-line', { 'cg-highlight': example.highlight.includes(index + 1) }]"><span class="cg-line-number" aria-hidden="true">{{ index + 1 }}</span><span class="cg-code-text"><span v-for="(token, tokenIndex) in line" :key="tokenIndex" :class="`cg-token-${token.type}`">{{ token.text }}</span></span>{{ '\n' }}</span></code></pre>
        <div class="cg-output"><span>EXPECTED OUTPUT</span><code>{{ example.output.trim() }}</code></div>
      </div>
    </section>

    <section class="cg-next cg-frame"><div><h2>Your next line starts here.</h2><p>Begin with a small program. Understand every line.</p></div><a class="cg-button cg-primary" :href="withBase('/learn/first-program')">Write your first program</a></section>
    <footer class="cg-footer cg-frame"><a class="cg-footer-brand" :href="withBase('/')"><img :src="withBase('/favicon.svg')" alt="" width="26" height="26">C Fieldguide</a><nav aria-label="Footer"><a :href="withBase('/learn/')">Learn</a><a :href="withBase('/language/')">Language</a><a :href="withBase('/library/')">Library</a><a :href="withBase('/gcc/standards')">C versions</a><a :href="withBase('/about')">Sources</a></nav><span>C99 first. Built with VitePress.</span></footer>
  </div>
</template>
