<script setup lang="ts">
import type { PostInput } from '~/composables/usePosts'

const route = useRoute()
const { deletePost, findPost, updatePost } = usePosts()
const { t } = useLocale()
const isDeleteModalOpen = shallowRef(false)
const isDeleting = shallowRef(false)
const deleteError = shallowRef('')

const postId = computed(() => Number(route.params.id))
const { data: post } = await useAsyncData(`post-${postId.value}-edit`, () =>
  findPost(postId.value)
)
const breadcrumbs = computed(() => [
  {
    label: t('breadcrumbs.posts'),
    to: '/'
  },
  {
    label: String(postId.value),
    to: `/${postId.value}`
  },
  {
    label: t('breadcrumbs.edit')
  }
])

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

function openDeleteModal() {
  deleteError.value = ''
  isDeleteModalOpen.value = true
}

function closeDeleteModal() {
  if (isDeleting.value) {
    return
  }

  isDeleteModalOpen.value = false
  deleteError.value = ''
}

async function confirmDelete() {
  isDeleting.value = true
  deleteError.value = ''

  try {
    await deletePost(postId.value)
    await navigateTo('/')
  } catch (deletePostError) {
    deleteError.value =
      deletePostError instanceof Error
        ? deletePostError.message
        : t('errors.deletePostFailed')
  } finally {
    isDeleting.value = false
  }
}
</script>

<template>
  <section v-if="post" class="mx-auto max-w-2xl space-y-6">
    <UiBreadcrumbs :items="breadcrumbs" />

    <div>
      <div
        class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <h1 class="text-2xl font-semibold text-slate-950">
          {{ t('pages.edit.heading') }}
        </h1>
        <UiBaseButton type="button" @click="openDeleteModal">
          {{ t('actions.delete') }}
        </UiBaseButton>
      </div>
    </div>

    <div class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <PostsPostForm
        :initial-value="initialValue"
        :submit-label="t('actions.saveChanges')"
        @submit="handleSubmit"
      />
    </div>

    <UiConfirmModal
      :cancel-label="t('actions.no')"
      :confirm-label="t('actions.yes')"
      :error="deleteError"
      :message="t('deleteModal.message')"
      :open="isDeleteModalOpen"
      :pending="isDeleting"
      :title="t('deleteModal.title')"
      @cancel="closeDeleteModal"
      @confirm="confirmDelete"
    />
  </section>
</template>
