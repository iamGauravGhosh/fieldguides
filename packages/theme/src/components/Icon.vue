<script setup>
defineProps({ name: { type: String, default: 'book' } })
const paths = {
  book: 'M12 7c-3-2-6-2-9-1v14c3-1 6-1 9 1m0-14c3-2 6-2 9-1v14c-3-1-6-1-9 1V7Z',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20',
  chip: 'M8 8h8v8H8zM9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  copy: 'M9 8h11v13H9zM15 8V3H4v13h5',
  check: 'm5 12 4 4L19 6',
  pause: 'M8 5v14m8-14v14',
  play: 'm8 4 12 8-12 8V4Z',
  terminal: 'm4 6 6 6-6 6m9 0h7',
  tree: 'M5 3v15h5m-5-9h5m0-3h10v6H10zm0 9h10v6H10z',
  braces: 'M8 3H6v6l-3 3 3 3v6h2m8-18h2v6l3 3-3 3v6h-2',
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z'
}
</script>

<template>
  <svg class="cf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name] || paths.book" /></svg>
</template>
