<script setup lang="ts">
import type { PostInput } from '~/composables/usePosts'

const { createPost } = usePosts()
const { t } = useLocale()

useHead({
  title: computed(() => `${t('pages.create.title')} | ${t('app.name')}`)
})

async function handleSubmit(input: PostInput) {
  const post = await createPost(input)
  await navigateTo(`/${post.id}`)
}
</script>

<template>
  <section class="mx-auto max-w-2xl space-y-6">
    <div>
      <NuxtLink
        class="text-sm font-medium text-sky-700 hover:text-sky-900"
        to="/"
      >
        {{ t('actions.backToPosts') }}
      </NuxtLink>
      <h1 class="mt-3 text-2xl font-semibold text-slate-950">
        {{ t('pages.create.heading') }}
      </h1>
    </div>

    <div class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <PostsPostForm
        :submit-label="t('actions.createPost')"
        @submit="handleSubmit"
      />
    </div>
  </section>
</template>
