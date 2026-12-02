<script setup>
import { withBase } from 'vitepress'
import { containsPage } from '../../sidebar.mjs'
const props = defineProps({ item: { type: Object, required: true }, id: { type: String, required: true }, depth: { type: Number, default: 0 }, currentLink: { type: String, required: true }, expanded: { type: Object, required: true } })
const emit = defineEmits(['toggle'])
function isCurrent(link) { return link?.replace(/\/$/, '') === props.currentLink.replace(/\/$/, '') }
</script>

<template>
  <section v-if="item.items" class="hs-sidebar-section" :class="{ 'hs-sidebar-nested': depth > 0, 'has-active': containsPage(item, currentLink) }">
    <component :is="depth === 0 ? 'h2' : 'h3'" class="hs-sidebar-heading">
      <button type="button" :aria-expanded="expanded.has(id)" :aria-controls="`${id}-panel`" @click="emit('toggle', id)">
        <span>{{ item.text }}</span><span class="hs-sidebar-chevron" aria-hidden="true" />
      </button>
    </component>
    <div :id="`${id}-panel`" class="hs-sidebar-panel" :class="{ 'is-open': expanded.has(id) }" :inert="!expanded.has(id)" :aria-hidden="!expanded.has(id)">
      <div class="hs-sidebar-panel-inner"><ul class="hs-sidebar-list">
        <li v-for="(child, index) in item.items" :key="child.link || child.text">
          <SidebarSection v-if="child.items" :item="child" :id="`${id}-${index}`" :depth="depth + 1" :current-link="currentLink" :expanded="expanded" @toggle="emit('toggle', $event)" />
          <a v-else :href="withBase(child.link)" :aria-current="isCurrent(child.link) ? 'page' : undefined">{{ child.text }}</a>
        </li>
      </ul></div>
    </div>
  </section>
  <a v-else class="hs-sidebar-standalone" :href="withBase(item.link)" :aria-current="isCurrent(item.link) ? 'page' : undefined">{{ item.text }}</a>
</template>
