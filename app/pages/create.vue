<script setup lang="ts">
import type { PostInput } from '~/composables/usePosts'

const { createPost } = usePosts()

async function handleSubmit(input: PostInput) {
  const post = createPost(input)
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
        Back to posts
      </NuxtLink>
      <h1 class="mt-3 text-2xl font-semibold text-slate-950">Create post</h1>
    </div>

    <div class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <PostsPostForm submit-label="Create post" @submit="handleSubmit" />
    </div>
  </section>
</template>
