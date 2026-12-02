<script setup>
import DefaultTheme from 'vitepress/theme'
import Sidebar from './components/Sidebar.vue'
</script>

<template>
  <DefaultTheme.Layout>
    <template #sidebar-nav-before><Sidebar /></template>
  </DefaultTheme.Layout>
</template>
