<script setup>
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import catalog from '../../catalog.json'
import navigation from '../../navigation.json'
import { createSidebar, pageLink } from '../../sidebar.mjs'
import SidebarSection from './SidebarSection.vue'

const { page } = useData()
const items = createSidebar(navigation, catalog)
const currentLink = computed(() => pageLink(page.value.relativePath))
function expandedGroups(nodes, prefix = 'hs-nav') {
  return nodes.flatMap((item, index) => {
    const id = `${prefix}-${index}`
    return item.items ? [id, ...expandedGroups(item.items, id)] : []
  })
}
// All sections start open. Only the reader's disclosure controls change them;
// changing pages never resets or overrides those choices.
const expanded = ref(new Set(expandedGroups(items)))
function toggle(id) {
  const next = new Set(expanded.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expanded.value = next
}
</script>

<template>
  <div class="hs-sidebar-tree">
    <SidebarSection v-for="(item, index) in items" :key="item.text" :item="item" :id="`hs-nav-${index}`" :current-link="currentLink" :expanded="expanded" @toggle="toggle" />
  </div>
</template>
