<script setup lang="ts">
const route = useRoute()
const { findPost } = usePosts()
const { t } = useLocale()

const postId = computed(() => Number(route.params.id))
const { data: post } = await useAsyncData(`post-${postId.value}`, () =>
  findPost(postId.value)
)

useHead({
  title: computed(
    () => `${post.value?.title ?? t('pages.detail.title')} | ${t('app.name')}`
  )
})

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: t('errors.postNotFound')
  })
}
</script>

<template>
  <article v-if="post" class="mx-auto max-w-3xl space-y-6">
    <div>
      <NuxtLink
        class="text-sm font-medium text-sky-700 hover:text-sky-900"
        to="/"
      >
        {{ t('actions.backToPosts') }}
      </NuxtLink>
      <div
        class="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
      >
        <div>
          <p class="text-sm font-medium text-slate-500">
            {{ t('pages.detail.postNumber', { id: post.id }) }}
          </p>
          <h1 class="mt-1 text-3xl font-semibold text-slate-950">
            {{ post.title }}
          </h1>
        </div>

        <NuxtLink
          class="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          :to="`/${post.id}/edit`"
        >
          {{ t('actions.edit') }}
        </NuxtLink>
      </div>
    </div>

    <div class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <p class="whitespace-pre-line leading-7 text-slate-700">
        {{ post.body }}
      </p>
    </div>
  </article>
</template>
