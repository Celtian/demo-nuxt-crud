<script setup lang="ts">
const route = useRoute()
const { deletePost, findPost } = usePosts()
const { t } = useLocale()
const isDeleteModalOpen = shallowRef(false)
const isDeleting = shallowRef(false)
const deleteError = shallowRef('')

const postId = computed(() => Number(route.params.id))
const { data: post } = await useAsyncData(`post-${postId.value}`, () =>
  findPost(postId.value)
)
const breadcrumbs = computed(() => [
  {
    label: t('breadcrumbs.posts'),
    to: '/'
  },
  {
    label: String(postId.value)
  }
])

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
  <article v-if="post" class="mx-auto max-w-3xl space-y-6">
    <UiBreadcrumbs :items="breadcrumbs" />

    <div>
      <div
        class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
      >
        <div>
          <p class="text-sm font-medium text-slate-500">
            {{ t('pages.detail.postNumber', { id: post.id }) }}
          </p>
          <h1 class="mt-1 text-3xl font-semibold text-slate-950">
            {{ post.title }}
          </h1>
        </div>

        <div class="flex items-center gap-3">
          <UiBaseButton :to="`/${post.id}/edit`">
            {{ t('actions.edit') }}
          </UiBaseButton>
          <UiBaseButton type="button" @click="openDeleteModal">
            {{ t('actions.delete') }}
          </UiBaseButton>
        </div>
      </div>
    </div>

    <div class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <p class="whitespace-pre-line leading-7 text-slate-700">
        {{ post.body }}
      </p>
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
  </article>
</template>
