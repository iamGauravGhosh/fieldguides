<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import catalog from '../../catalog.json'
const selected = ref(0)
const examples = [
  { name: 'Transform', filename: 'Functions.hs', code: '-- One function. Every element.\ndouble :: Integer -> Integer\ndouble n = n * 2\n\nmap double [1, 2, 3]', output: '[2,4,6]', title: 'Small functions.\nUseful combinations.', explanation: 'Write a transformation once. Apply it to a whole list with map. The input stays unchanged, and each step has a type you can inspect.', url: '/language/functions' },
  { name: 'Choose', filename: 'Patterns.hs', code: '-- Handle the empty case, too.\nfirstOr :: a -> [a] -> a\nfirstOr fallback [] = fallback\nfirstOr _ (x:_) = x\n\nfirstOr 0 []', output: '0', title: 'Every shape.\nAn explicit answer.', explanation: 'Pattern matching makes the cases visible. Give an empty list a fallback and a nonempty list a result, with no hidden exception.', url: '/language/pattern-matching' },
  { name: 'Validate', filename: 'Parsing.hs', code: 'import Text.Read (readMaybe)\n\n-- All valid, or no result.\ntraverse readMaybe ["12", "34"]\n  :: Maybe [Int]', output: 'Just [12,34]', title: 'Make failure\npart of the type.', explanation: 'Parse each item, then combine the results. If an item is invalid, the result is Nothing. Your program can handle that case deliberately.', url: '/recipes/parse-input' }
]
const current = computed(() => examples[selected.value])
// Tokens are rendered as text nodes; example source never becomes HTML.
const highlighted = computed(() => current.value.code.split(/(--[^\n]*|"(?:[^"\\]|\\.)*"|\b(?:import|where|case|of|let|in|do)\b|\b[A-Z][A-Za-z]*\b|\b\d+\b|::|->|<-|=|\*)/g).map(text => ({ text, kind: text.startsWith('--') ? 'comment' : text.startsWith('"') ? 'string' : /^(import|where|case|of|let|in|do)$/.test(text) ? 'keyword' : /^[A-Z]/.test(text) ? 'type' : /^\d+$/.test(text) ? 'number' : /^(::|->|<-|=|\*)$/.test(text) ? 'operator' : '' })))
const commands = [
  { name: 'GHCi', command: 'ghci -XHaskell2010', description: 'Explore expressions interactively' },
  { name: 'Check', command: 'ghc -Wall -fno-code Main.hs', description: 'Check a source file without building' },
  { name: 'Run', command: 'runghc Main.hs', description: 'Run your first Haskell program' }
]
const commandIndex = ref(0)
const copied = ref(false)
const copyError = ref('')
async function copyCommand() {
  try { await navigator.clipboard.writeText(commands[commandIndex.value].command); copied.value = true; copyError.value = '' }
  catch { copyError.value = 'Copy unavailable. Select the command to copy it.' }
}
function selectCommand(index) { commandIndex.value = index; copied.value = false; copyError.value = '' }
const topics = [
  { marker: 'λ', title: 'The language', description: 'Types, functions, patterns, and the ideas that connect them.', url: '/language/', links: [['Functions', '/language/functions'], ['Data types', '/language/data-types'], ['Laziness', '/language/laziness']] },
  { marker: '[]', title: 'The library', description: 'Find an operation. Understand its inputs, results, and limits.', url: '/library/', links: [['Prelude', '/library/prelude'], ['Data.List', '/library/data-list'], ['System.IO', '/library/system-io']] },
  { marker: '::', title: 'The toolchain', description: 'From a GHCi session to modules, packages, and a tested project.', url: '/ghc/', links: [['GHCi', '/ghc/ghci'], ['Cabal', '/ghc/cabal'], ['Compiler errors', '/learn/errors']] }
]
</script>

<template>
  <main class="hs-home">
    <section class="hs-hero" aria-labelledby="hs-title">
      <div class="hs-hero-copy">
        <a class="hs-origin" :href="withBase('/about')"><span class="hs-origin-mark" aria-hidden="true">λ</span> A FIELDGUIDE FOR HASKELL</a>
        <h1 id="hs-title">Haskell,<br>clearly explained.</h1>
        <p class="hs-hero-description">A practical guide to the language, its libraries,<br class="hs-desktop-break"> and the ideas behind them.</p>
        <div class="hs-actions"><a class="hs-button hs-button-primary" :href="withBase('/learn/first-program')">Get started</a><a class="hs-button" :href="withBase('/library/symbols')">Library reference</a></div>
        <div class="hs-command">
          <div class="hs-command-tabs" aria-label="Choose a GHC command"><button v-for="(item, index) in commands" :key="item.name" type="button" :aria-pressed="commandIndex === index" @click="selectCommand(index)">{{ item.name }}</button><span>terminal</span></div>
          <div class="hs-command-line"><span aria-hidden="true">$</span><code>{{ commands[commandIndex].command }}</code><button type="button" :aria-label="copied ? 'Command copied' : 'Copy command'" @click="copyCommand"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path v-if="copied" d="m4 10 4 4 8-8"/><template v-else><rect x="7" y="7" width="9" height="10" rx="1.5"/><path d="M12 7V3H3v10h4"/></template></svg></button></div>
          <p class="sr-only" role="status">{{ copyError || (copied ? 'Command copied' : commands[commandIndex].description) }}</p>
          <p v-if="copyError" class="hs-copy-error">{{ copyError }}</p>
        </div>
      </div>
    </section>
    <div class="hs-foundations"><span>A place to learn. A reference to return to.</span><div><a :href="withBase('/language/')">Haskell 2010</a><span aria-hidden="true">/</span><a :href="withBase('/ghc/')">GHC &amp; GHCi</a><span aria-hidden="true">/</span><a :href="withBase('/learn/best-practices')">Practical by default</a></div></div>
    <section class="hs-topics" aria-labelledby="hs-topics-title">
      <header class="hs-section-heading"><span class="hs-eyebrow">THE REFERENCE</span><h2 id="hs-topics-title">Find your way through Haskell.</h2><p>Start with a question. Follow it as far as you need.</p></header>
      <div class="hs-topic-grid"><article v-for="topic in topics" :key="topic.title"><span class="hs-topic-mark" aria-hidden="true">{{ topic.marker }}</span><h3><a :href="withBase(topic.url)">{{ topic.title }}</a></h3><p>{{ topic.description }}</p><div class="hs-topic-links"><a v-for="[text, url] in topic.links" :key="url" :href="withBase(url)">{{ text }}</a></div></article></div>
    </section>
    <section class="hs-example-section" aria-labelledby="hs-example-title">
      <div class="hs-example-copy"><span class="hs-eyebrow">LEARN BY EXAMPLE</span><h2 id="hs-example-title">{{ current.title }}</h2><p>{{ current.explanation }}</p><a class="hs-inline-link" :href="withBase(current.url)">Understand this example</a><p class="hs-example-note">Illustrative fragments to try in GHCi.<br>Every guide explains what to expect and why.</p></div>
      <div class="hs-example-side"><div class="hs-example-window"><div class="hs-example-top"><div class="hs-example-buttons" aria-label="Choose an example"><button v-for="(example, index) in examples" :key="example.name" type="button" :aria-pressed="selected === index" @click="selected = index">{{ example.name }}</button></div><span>.hs</span></div><div class="hs-file-name">{{ current.filename }}</div><pre><code><span v-for="(token, index) in highlighted" :key="index" :class="token.kind ? `hs-token-${token.kind}` : ''">{{ token.text }}</span></code></pre><div class="hs-output"><span>RESULT</span><code>{{ current.output }}</code></div></div></div>
    </section>
    <section class="hs-practice" aria-labelledby="hs-practice-title"><div><span class="hs-eyebrow">PUT IT TO WORK</span><h2 id="hs-practice-title">From expressions<br>to real programs.</h2><p>Complete examples, deliberate error handling, and the habits that make your next program easier to write.</p><a class="hs-inline-link" :href="withBase('/recipes/')">Browse the recipes</a></div><div class="hs-recipe-list"><a :href="withBase('/recipes/parse-input')"><span class="hs-recipe-kind">INPUT</span><strong>Parse and validate</strong><span>Turn text into values you can trust.</span></a><a :href="withBase('/recipes/file-summary')"><span class="hs-recipe-kind">FILES</span><strong>Read a file safely</strong><span>Keep data and resource lifetimes together.</span></a><a :href="withBase('/recipes/optional-workflow')"><span class="hs-recipe-kind">COMPOSITION</span><strong>Connect the steps</strong><span>Combine lookups and handle missing results.</span></a></div></section>
    <section class="hs-start"><span class="hs-origin-mark" aria-hidden="true">λ</span><h2>Your first program starts here.</h2><p>No prior Haskell knowledge needed. Bring your curiosity.</p><a class="hs-button hs-button-primary" :href="withBase('/learn/first-program')">Start learning Haskell</a></section>
    <footer class="hs-footer"><a class="hs-footer-brand" :href="withBase('/')">haskell<span>FIELDGUIDE</span></a><div><span>Language, library, and GHC.</span><a :href="withBase('/about')">Coverage &amp; sources</a><span>{{ catalog.modules.length }} module guides</span></div></footer>
  </main>
</template>
