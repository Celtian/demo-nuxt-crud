<script setup lang="ts">
import type { PostInput } from '~/composables/usePosts'

const route = useRoute()
const { findPost, updatePost } = usePosts()

const postId = computed(() => Number(route.params.id))
const post = computed(() => findPost(postId.value))

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Post not found'
  })
}

const initialValue = computed<PostInput>(() => ({
  title: post.value?.title ?? '',
  body: post.value?.body ?? ''
}))

async function handleSubmit(input: PostInput) {
  const updatedPost = updatePost(postId.value, input)

  if (!updatedPost) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Post not found'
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
        Back to detail
      </NuxtLink>
      <h1 class="mt-3 text-2xl font-semibold text-slate-950">Edit post</h1>
    </div>

    <div class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <PostsPostForm
        :initial-value="initialValue"
        submit-label="Save changes"
        @submit="handleSubmit"
      />
    </div>
  </section>
</template>
