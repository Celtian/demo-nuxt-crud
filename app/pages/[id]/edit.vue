<script setup lang="ts">
import type { PostInput } from '~/composables/usePosts'

const route = useRoute()
const { findPost, updatePost } = usePosts()
const { t } = useLocale()

const postId = computed(() => Number(route.params.id))
const { data: post } = await useAsyncData(`post-${postId.value}-edit`, () =>
  findPost(postId.value)
)

useHead({
  title: computed(() => `${t('pages.edit.title')} | ${t('app.name')}`)
})

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: t('errors.postNotFound')
  })
}

const initialValue = computed<PostInput>(() => ({
  title: post.value?.title ?? '',
  body: post.value?.body ?? ''
}))

async function handleSubmit(input: PostInput) {
  const updatedPost = await updatePost(postId.value, input)

  if (!updatedPost) {
    throw createError({
      statusCode: 404,
      statusMessage: t('errors.postNotFound')
    })
  }

  await navigateTo(`/${updatedPost.id}`)
}
</script>

<template>
  <section v-if="post" class="mx-auto max-w-2xl space-y-6">
    <div>
      <NuxtLink
        class="text-sm font-medium text-sky-700 hover:text-sky-900"
        :to="`/${post.id}`"
      >
        {{ t('actions.backToDetail') }}
      </NuxtLink>
      <h1 class="mt-3 text-2xl font-semibold text-slate-950">
        {{ t('pages.edit.heading') }}
      </h1>
    </div>

    <div class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <PostsPostForm
        :initial-value="initialValue"
        :submit-label="t('actions.saveChanges')"
        @submit="handleSubmit"
      />
    </div>
  </section>
</template>
