<script setup lang="ts">
export interface BreadcrumbItem {
  label: string
  to?: string
}

defineProps<{
  items: BreadcrumbItem[]
}>()

const { t } = useLocale()
</script>

<template>
  <nav :aria-label="t('breadcrumbs.label')" class="text-sm font-semibold">
    <ol class="flex flex-wrap items-center gap-5">
      <li v-for="(item, index) in items" :key="`${item.label}-${index}`">
        <div class="flex items-center gap-5">
          <NuxtLink
            v-if="item.to && index < items.length - 1"
            class="text-sky-700 transition hover:text-sky-900"
            :to="item.to"
          >
            {{ item.label }}
          </NuxtLink>
          <span v-else class="text-sky-700" aria-current="page">
            {{ item.label }}
          </span>

          <span
            v-if="index < items.length - 1"
            aria-hidden="true"
            class="text-slate-950"
          >
            &gt;
          </span>
        </div>
      </li>
    </ol>
  </nav>
</template>
