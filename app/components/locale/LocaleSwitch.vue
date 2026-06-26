<script setup lang="ts">
const { locale, setLocale, t } = useLocale()
</script>

<template>
  <div
    class="inline-flex rounded-md border border-slate-300 bg-white p-1"
    role="group"
    :aria-label="t('language.label')"
  >
    <button
      class="rounded px-3 py-1 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      :class="
        locale === 'cs'
          ? 'bg-sky-700 text-white'
          : 'text-slate-700 hover:bg-slate-100'
      "
      type="button"
      @click="setLocale('cs')"
    >
      CS
    </button>
    <button
      class="rounded px-3 py-1 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      :class="
        locale === 'en'
          ? 'bg-sky-700 text-white'
          : 'text-slate-700 hover:bg-slate-100'
      "
      type="button"
      @click="setLocale('en')"
    >
      EN
    </button>
  </div>
</template>
