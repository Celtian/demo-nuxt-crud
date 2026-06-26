<script setup lang="ts">
defineOptions({
  inheritAttrs: false
})
</script>

<template>
  <span
    v-bind="$attrs"
    aria-hidden="true"
    class="block animate-pulse rounded bg-slate-200"
  />
</template>
