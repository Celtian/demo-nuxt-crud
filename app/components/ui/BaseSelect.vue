<script setup lang="ts">
type SelectOption = {
  label: string
  value: number | string
}

defineOptions({
  inheritAttrs: false
})

const props = defineProps<{
  options: SelectOption[]
}>()

const model = defineModel<number | string>({ required: true })

function handleChange(event: Event) {
  const select = event.target as HTMLSelectElement
  const selectedOption = props.options.find(
    (option) => String(option.value) === select.value
  )

  if (selectedOption) {
    model.value = selectedOption.value
  }
}
</script>

<template>
  <span class="relative inline-flex">
    <select
      v-bind="$attrs"
      class="h-10 appearance-none rounded-md border border-slate-300 bg-white py-0 pl-4 pr-10 text-sm leading-10 text-slate-950 shadow-sm transition focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-200"
      :value="model"
      @change="handleChange"
    >
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
    <svg
      aria-hidden="true"
      class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-950"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      viewBox="0 0 24 24"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  </span>
</template>
