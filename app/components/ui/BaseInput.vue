<script setup lang="ts">
defineOptions({
  inheritAttrs: false
})

const model = defineModel<string>({ required: true })
</script>

<template>
  <input
    v-bind="$attrs"
    v-model="model"
    class="block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 shadow-sm transition placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-200"
  />
</template>
