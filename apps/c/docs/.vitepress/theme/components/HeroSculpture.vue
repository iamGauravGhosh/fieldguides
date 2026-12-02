<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { createSculpture, parseObj } from '../sculpture.mjs'
import modelSource from '../assets/c-sculpture.obj?raw'
import Icon from '@packages/theme/Icon.vue'

const canvas = ref(null)
const softwareCanvas = ref(null)
const ready = ref(false)
const paused = ref(false)
const renderer = ref('')
const failed = ref(false)
let scene
let meshes

function toggleMotion() {
  paused.value = !paused.value
  scene?.setPaused(paused.value)
}
function start(softwareOnly = false) {
  scene?.dispose()
  ready.value = false
  failed.value = false
  try {
    meshes ||= parseObj(modelSource)
    scene = createSculpture(canvas.value, meshes, () => start(true), { fallbackCanvas: softwareCanvas.value, softwareOnly })
    renderer.value = scene.mode
    scene.setPaused(paused.value)
    if (scene.fallbackReason) console.info('[C Fieldguide] Using software 3D:', scene.fallbackReason.message)
    ready.value = true
  } catch (error) {
    failed.value = true
    console.error('[C Fieldguide] Could not start the 3D sculpture:', error)
  }
}
onMounted(() => start())
onBeforeUnmount(() => scene?.dispose())
</script>

<template>
  <div class="cg-sculpture" :class="{ 'is-ready': ready }" :data-renderer="renderer">
    <img class="cg-sculpture-fallback" :src="withBase('/images/c-sculpture.png')" width="1254" height="1254" :alt="ready ? '' : 'A sculpted aluminium letter C'" :aria-hidden="ready" fetchpriority="high" decoding="async">
    <canvas ref="canvas" class="cg-sculpture-canvas cg-sculpture-webgl" :tabindex="ready && renderer === 'webgl' ? 0 : -1" role="img" aria-label="Interactive 3D aluminium C sculpture. Drag or use arrow keys to rotate. Press Home to reset." :aria-hidden="!ready || renderer !== 'webgl'" aria-describedby="sculpture-help" />
    <canvas ref="softwareCanvas" class="cg-sculpture-canvas cg-sculpture-software" :tabindex="ready && renderer === 'software' ? 0 : -1" role="img" aria-label="Interactive 3D aluminium C sculpture. Drag or use arrow keys to rotate. Press Home to reset." :aria-hidden="!ready || renderer !== 'software'" aria-describedby="sculpture-help" />
    <span id="sculpture-help" class="cg-art-caption">{{ ready ? 'DRAG TO ROTATE · ARROW KEYS TO EXPLORE' : failed ? '3D PREVIEW UNAVAILABLE' : 'A SMALL LANGUAGE. A DEEP UNDERSTANDING.' }}</span>
    <button v-if="ready" class="cg-motion-toggle" type="button" :aria-label="paused ? 'Play sculpture animation' : 'Pause sculpture animation'" :aria-pressed="paused" @click="toggleMotion"><Icon :name="paused ? 'play' : 'pause'" /><span>{{ paused ? 'Play' : 'Pause' }}</span></button>
    <button v-else-if="failed" class="cg-sculpture-retry" type="button" @click="start()">Retry 3D preview</button>
  </div>
</template>
