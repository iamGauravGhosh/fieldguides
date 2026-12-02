<script setup>
import { withBase } from 'vitepress'
import ExampleExplorer from './ExampleExplorer.vue'
const topics = [
  { mark: 'f(x)', title: 'Start with the foundations', text: 'Pure functions, immutable data, and the habits that make code easier to reason about.', link: '/learn/', label: 'Follow the learning path', tags: 'PURITY · VALUES · FUNCTIONS' },
  { mark: 'g ∘ f', title: 'Build useful combinations', text: 'Connect small transformations. Work with collections. Give failure a place in the type.', link: '/concepts/composition', label: 'Explore the concepts', tags: 'COMPOSITION · FOLDS · ERRORS' },
  { mark: '[ ]', title: 'Make the ideas your own', text: 'Trace a pipeline, predict the result, and practice with exercises you can check.', link: '/lab', label: 'Open the pipeline lab', tags: 'EXPLORE · CHANGE · UNDERSTAND' }
]
</script>

<template>
  <div class="fp-home">
    <section class="fp-hero" aria-labelledby="fp-title">
      <div class="fp-hero-copy">
        <span class="fp-eyebrow">THE FUNCTIONAL PROGRAMMING FIELDGUIDE</span>
        <h1 id="fp-title">Small functions.<br><em>Clear thinking.</em></h1>
        <p>Learn to think in transformations.<br>Practical ideas, explained through code<br class="fp-wide-break"> in five different languages.</p>
        <div class="fp-actions"><a class="fp-button fp-button-primary" :href="withBase('/learn/')">Start learning</a><a class="fp-button" :href="withBase('/examples/')">Compare the code</a></div>
        <div class="fp-hero-note"><span>λ</span> One set of ideas. More ways to see them.</div>
      </div>
      <div class="fp-hero-model" role="img" aria-label="A pipeline filters 1 through 6 to the even numbers 2, 4, 6, squares them to 4, 16, 36, and sums them to 56.">
        <div class="fp-model-top"><span>FOLLOW THE DATA</span><span>input → output</span></div>
        <div class="fp-model-input"><span>INPUT</span><div><i>1</i><i class="fp-kept">2</i><i>3</i><i class="fp-kept">4</i><i>5</i><i class="fp-kept">6</i></div></div>
        <div class="fp-model-flow"><div class="fp-flow-line"></div><div class="fp-model-row"><code>filter</code><span>keep the even numbers</span><b>[2, 4, 6]</b></div><div class="fp-model-row"><code>map</code><span>square each number</span><b>[4, 16, 36]</b></div><div class="fp-model-row"><code>fold</code><span>add them together</span><b>56</b></div></div>
        <div class="fp-model-bottom"><span>Same input. Same result.</span><span class="fp-model-result">56<span>THE RESULT</span></span></div>
      </div>
    </section>
    <div class="fp-language-strip"><span>LEARN THE IDEA. READ YOUR LANGUAGE.</span><div><a :href="withBase('/languages/c')">C</a><a :href="withBase('/languages/cpp')">C++</a><a :href="withBase('/languages/haskell')">Haskell</a><a :href="withBase('/languages/python')">Python</a><a :href="withBase('/languages/typescript')">TypeScript</a></div></div>
    <section class="fp-paths" aria-labelledby="fp-path-title"><header class="fp-section-heading"><span class="fp-eyebrow">A DIFFERENT WAY TO APPROACH A PROBLEM</span><h2 id="fp-path-title">Less hidden state.<br>More visible intent.</h2><p>Understand what goes in, what comes out,<br>and how the pieces fit together.</p></header><div class="fp-topic-grid"><article v-for="topic in topics" :key="topic.link"><span class="fp-topic-mark" aria-hidden="true">{{ topic.mark }}</span><h3>{{ topic.title }}</h3><p>{{ topic.text }}</p><span class="fp-topic-tags">{{ topic.tags }}</span><a :href="withBase(topic.link)">{{ topic.label }}</a></article></div></section>
    <section class="fp-home-example" aria-labelledby="fp-example-title"><div><span class="fp-eyebrow">SAME IDEA, DIFFERENT SYNTAX</span><h2 id="fp-example-title">One transformation.<br>Five perspectives.</h2><p>Keep the even numbers. Square them. Add them up. Switch languages to see what stays the same and what changes.</p><div class="fp-example-equation"><code>[1, 2, 3, 4, 5, 6]</code><span>filter · map · fold</span><strong>56</strong></div><a class="fp-inline-link" :href="withBase('/concepts/collections')">Understand the pipeline</a><p class="fp-home-example-note">Complete programs with expected output.<br>Run them locally in your own toolchain.</p></div><ExampleExplorer compact /></section>
    <section class="fp-next"><span class="fp-eyebrow">UNDERSTAND IT BY DOING IT</span><h2>A little curiosity.<br>A few small functions.</h2><p>No new language required. Start with the one you know.</p><div class="fp-actions"><a class="fp-button fp-button-primary" :href="withBase('/learn/thinking')">Learn to think functionally</a><a class="fp-button" :href="withBase('/exercises')">Try the exercises</a></div></section>
    <footer class="fp-footer"><a :href="withBase('/')"><span aria-hidden="true">λ</span> Functional <small>FIELDGUIDE</small></a><nav aria-label="Footer"><a :href="withBase('/glossary')">Glossary</a><a :href="withBase('/learn/setup')">Setup</a><a :href="withBase('/about')">Coverage &amp; sources</a></nav><span>Small steps. Useful ideas.</span></footer>
  </div>
</template>
