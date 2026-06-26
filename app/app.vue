<script setup lang="ts">
const { locale, t } = useLocale()

useHead({
  htmlAttrs: {
    lang: locale
  },
  title: computed(() => t('app.name'))
})
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-slate-950">
    <NuxtRouteAnnouncer />

    <header class="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <div
        class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4"
      >
        <NuxtLink
          class="text-lg font-semibold text-slate-950 transition hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
          to="/"
        >
          {{ t('app.name') }}
        </NuxtLink>
        <LocaleSwitch />
      </div>
    </header>

    <main class="flex-1 bg-slate-50">
      <div class="mx-auto max-w-6xl px-6 py-8">
        <NuxtPage />
      </div>
    </main>

    <footer class="border-t border-slate-200">
      <div
        class="mx-auto max-w-6xl px-6 py-4 text-center text-sm text-slate-600"
      >
        {{ t('app.footer') }}
      </div>
    </footer>
  </div>
</template>
