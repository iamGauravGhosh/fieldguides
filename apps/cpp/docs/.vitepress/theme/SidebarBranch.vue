<script setup>
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { containsPage, isCurrentPage, sidebarLabel } from './sidebar.mjs'

const props = defineProps({
  item: { type: Object, required: true },
  nodeKey: { type: String, required: true },
  depth: { type: Number, default: 0 }
})
const { page } = useData()
const hasChildren = computed(() => !!props.item.items?.length)
const active = computed(() => isCurrentPage(page.value.relativePath, props.item.link))
const containsActive = computed(() => containsPage(props.item, page.value.relativePath))
// Initialize once, including during SSR. Route changes update highlighting only;
// user-controlled disclosure state stays in this persistent component instance.
const expanded = ref(containsActive.value || props.item.collapsed !== true)
const panelId = computed(() => `cpp-sidebar-${props.nodeKey}`)
const label = computed(() => sidebarLabel(props.item.text))
</script>

<template>
  <div :class="['cpp-sidebar-branch', { 'cpp-sidebar-root': depth === 0, 'is-current': active, 'contains-current': containsActive }]">
    <button v-if="hasChildren" type="button" class="cpp-sidebar-toggle" :aria-expanded="expanded" :aria-controls="panelId" @click="expanded = !expanded">
      <span>{{ label }}</span><span class="cpp-sidebar-chevron" aria-hidden="true" />
    </button>
    <a v-else-if="item.link" class="cpp-sidebar-link" :href="withBase(item.link)" :aria-current="active ? 'page' : undefined" :target="item.target" :rel="item.rel">{{ label }}</a>
    <span v-else class="cpp-sidebar-label">{{ label }}</span>
    <div v-if="hasChildren" :id="panelId" :class="['cpp-sidebar-disclosure', { 'is-expanded': expanded }]" :inert="expanded ? undefined : true" :aria-hidden="!expanded">
      <div class="cpp-sidebar-children">
        <SidebarBranch v-for="(child, index) in item.items" :key="child.text" :item="child" :node-key="`${nodeKey}-${index}`" :depth="depth + 1" />
      </div>
    </div>
  </div>
</template>
