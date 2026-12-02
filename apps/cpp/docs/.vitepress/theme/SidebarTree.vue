<script setup>
import { computed } from 'vue'
import SidebarBranch from './SidebarBranch.vue'
const props = defineProps({ items: { type: Array, default: () => [] } })
// VitePress groups trailing leaf links in an anonymous item; keep them as links.
const groups = computed(() => props.items.flatMap(item => item.text ? [item] : item.items || []))
</script>

<template>
  <div class="cpp-sidebar-tree">
    <SidebarBranch v-for="(item, index) in groups" :key="item.text" :item="item" :node-key="String(index)" :depth="0" />
  </div>
</template>
