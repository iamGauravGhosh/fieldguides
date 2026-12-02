<script setup>
import { withBase } from 'vitepress'
defineProps({ file: { type: String, required: true }, label: { type: String, default: '' } })
</script>

<template><a :href="withBase(`/examples/${file}`)" download>{{ label || file }}</a></template>
