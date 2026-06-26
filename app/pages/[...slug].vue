<script setup lang="ts">
const { t } = useLocale()

setResponseStatus(404)

useHead({
  title: computed(() => `${t('pages.notFound.title')} | ${t('app.name')}`)
})
</script>

<template>
  <section
    class="mx-auto max-w-2xl rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm"
  >
    <p class="text-sm font-semibold uppercase text-slate-500">404</p>
    <h1 class="mt-3 text-3xl font-semibold text-slate-950">
      {{ t('errors.notFoundTitle') }}
    </h1>
    <p class="mt-3 text-slate-600">
      {{ t('errors.notFoundDescription') }}
    </p>
    <UiBaseButton class="mt-6" to="/" variant="primary">
      {{ t('actions.backToPosts') }}
    </UiBaseButton>
  </section>
</template>
