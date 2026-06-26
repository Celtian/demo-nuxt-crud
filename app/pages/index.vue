<script setup lang="ts">
import type { Post } from '~/composables/usePosts'

const { deletePost, listPosts } = usePosts()
const { t } = useLocale()
const page = shallowRef(1)
const limit = shallowRef(5)
const search = shallowRef('')
const debouncedSearch = shallowRef('')
const postPendingDelete = shallowRef<Post | null>(null)
const isDeleting = shallowRef(false)
const deleteError = shallowRef('')
let searchDebounce: ReturnType<typeof setTimeout> | undefined
const {
  data: postList,
  error,
  pending,
  refresh
} = await useAsyncData(
  'posts',
  () =>
    listPosts({
      page: page.value,
      limit: limit.value,
      query: debouncedSearch.value
    }),
  {
    watch: [page, limit, debouncedSearch]
  }
)

const posts = computed(() => postList.value?.items ?? [])
const totalCount = computed(() => postList.value?.totalCount ?? 0)
const totalPages = computed(() =>
  Math.max(1, Math.ceil(totalCount.value / limit.value))
)
const firstItem = computed(() =>
  totalCount.value === 0 ? 0 : (page.value - 1) * limit.value + 1
)
const lastItem = computed(() =>
  Math.min(page.value * limit.value, totalCount.value)
)
const canGoPrevious = computed(() => page.value > 1)
const canGoNext = computed(() => page.value < totalPages.value)
const pageSizeOptions = [5, 10, 25, 50]
const pageSizeSelectOptions = pageSizeOptions.map((pageSize) => ({
  label: String(pageSize),
  value: pageSize
}))
const skeletonRows = computed(() =>
  Array.from({ length: limit.value }, (_, index) => index)
)

useHead({
  title: computed(() => `${t('pages.posts.title')} | ${t('app.name')}`)
})

function goToPreviousPage() {
  if (!canGoPrevious.value) {
    return
  }

  page.value -= 1
}

watch(limit, () => {
  page.value = 1
})

watch(search, (value) => {
  clearTimeout(searchDebounce)

  searchDebounce = setTimeout(() => {
    page.value = 1
    debouncedSearch.value = value.trim()
  }, 300)
})

onUnmounted(() => {
  clearTimeout(searchDebounce)
})

function goToNextPage() {
  if (!canGoNext.value) {
    return
  }

  page.value += 1
}

function openDeleteModal(post: Post) {
  postPendingDelete.value = post
  deleteError.value = ''
}

function closeDeleteModal() {
  if (isDeleting.value) {
    return
  }

  postPendingDelete.value = null
  deleteError.value = ''
}

async function confirmDelete() {
  if (!postPendingDelete.value) {
    return
  }

  isDeleting.value = true
  deleteError.value = ''

  try {
    await deletePost(postPendingDelete.value.id)
    postPendingDelete.value = null

    if (posts.value.length === 1 && page.value > 1) {
      page.value -= 1
    } else {
      await refresh()
    }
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
  <section class="space-y-6">
    <div
      class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <h1 class="text-2xl font-semibold text-slate-950">
          {{ t('pages.posts.heading') }}
        </h1>
        <p class="mt-1 text-sm text-slate-600">
          {{ t('pages.posts.description') }}
        </p>
      </div>

      <UiBaseButton to="/create" variant="primary">
        {{ t('actions.createPost') }}
      </UiBaseButton>
    </div>

    <div class="max-w-md">
      <label class="space-y-2">
        <span class="block text-sm font-medium text-slate-700">
          {{ t('search.label') }}
        </span>
        <UiBaseInput
          v-model="search"
          :placeholder="t('search.placeholder')"
          type="search"
        />
      </label>
    </div>

    <div
      class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
    >
      <div v-if="error" class="px-4 py-6 text-sm text-red-700">
        {{ error.message }}
      </div>
      <div class="overflow-x-auto">
        <table
          class="w-full min-w-[760px] table-fixed divide-y divide-slate-200 text-left text-sm"
        >
          <colgroup>
            <col class="w-[34%]" />
            <col class="w-[56%]" />
            <col class="w-[10%]" />
          </colgroup>
          <thead class="bg-slate-100 text-xs uppercase text-slate-600">
            <tr>
              <th class="px-5 py-4 font-semibold" scope="col">
                {{ t('table.title') }}
              </th>
              <th class="px-5 py-4 font-semibold" scope="col">
                {{ t('table.body') }}
              </th>
              <th class="px-5 py-4 text-right font-semibold" scope="col">
                {{ t('table.actions') }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            <template v-if="pending">
              <tr v-for="row in skeletonRows" :key="row" class="h-[100px]">
                <td class="px-5 py-4 align-middle">
                  <UiSkeleton class="h-5 w-11/12" />
                  <UiSkeleton class="mt-3 h-5 w-4/5" />
                </td>
                <td class="px-5 py-4 align-middle">
                  <UiSkeleton class="h-5 w-full" />
                  <UiSkeleton class="mt-3 h-5 w-5/6" />
                </td>
                <td class="px-5 py-4 align-middle">
                  <div class="flex justify-end">
                    <UiSkeleton class="h-10 w-10 rounded-md" />
                  </div>
                </td>
              </tr>
            </template>

            <template v-else>
              <tr v-for="post in posts" :key="post.id" class="h-[100px]">
                <td class="px-5 py-4 align-middle text-slate-950">
                  <NuxtLink
                    class="line-clamp-2 font-semibold text-slate-950 transition hover:text-sky-700"
                    :to="`/${post.id}`"
                  >
                    {{ post.title }}
                  </NuxtLink>
                </td>
                <td class="px-5 py-4 align-middle text-slate-700">
                  <p class="line-clamp-2 leading-6">
                    {{ post.body }}
                  </p>
                </td>
                <td class="px-5 py-4 align-middle">
                  <div class="flex justify-end">
                    <UiDropdownMenu>
                      <template #trigger="{ isOpen, toggle }">
                        <button
                          :aria-expanded="isOpen"
                          :aria-label="t('actions.openMenu')"
                          class="inline-flex h-10 w-10 items-center justify-center rounded-md border border-transparent text-2xl leading-none text-slate-600 transition hover:border-slate-300 hover:bg-white hover:text-slate-950 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-200"
                          type="button"
                          @click="toggle"
                        >
                          ⋮
                        </button>
                      </template>
                      <template #default="{ close }">
                        <NuxtLink
                          class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                          :to="`/${post.id}`"
                          @click="close"
                        >
                          <span
                            class="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-xs font-semibold text-white"
                          >
                            i
                          </span>
                          {{ t('actions.detail') }}
                        </NuxtLink>
                        <NuxtLink
                          class="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                          :to="`/${post.id}/edit`"
                          @click="close"
                        >
                          <span
                            class="inline-flex h-5 w-5 items-center justify-center text-slate-800"
                          >
                            <svg
                              aria-hidden="true"
                              class="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              stroke-width="2"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 20h9" />
                              <path
                                d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"
                              />
                            </svg>
                          </span>
                          {{ t('actions.edit') }}
                        </NuxtLink>
                        <button
                          class="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                          type="button"
                          @click="
                            () => {
                              close()
                              openDeleteModal(post)
                            }
                          "
                        >
                          <span
                            class="inline-flex h-5 w-5 items-center justify-center text-slate-800"
                          >
                            <svg
                              aria-hidden="true"
                              class="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              stroke-width="2"
                              viewBox="0 0 24 24"
                            >
                              <path d="M3 6h18" />
                              <path d="M8 6V4h8v2" />
                              <path d="M19 6l-1 14H6L5 6" />
                            </svg>
                          </span>
                          {{ t('actions.delete') }}
                        </button>
                      </template>
                    </UiDropdownMenu>
                  </div>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
      <div
        class="flex flex-col gap-4 border-t border-slate-200 px-4 py-4 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-end"
      >
        <label class="flex items-center gap-3">
          <span>{{ t('pagination.itemsPerPage') }}</span>
          <UiBaseSelect v-model="limit" :options="pageSizeSelectOptions" />
        </label>

        <p class="min-w-32 text-slate-950 sm:text-center">
          {{
            t('pagination.range', {
              first: firstItem,
              last: lastItem,
              total: totalCount
            })
          }}
        </p>

        <div class="flex items-center gap-2">
          <button
            :aria-label="t('pagination.previousPage')"
            class="inline-flex h-10 w-10 items-center justify-center rounded-md text-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"
            :disabled="!canGoPrevious || pending"
            :title="t('pagination.previousPage')"
            type="button"
            @click="goToPreviousPage"
          >
            ‹
          </button>
          <button
            :aria-label="t('pagination.nextPage')"
            class="inline-flex h-10 w-10 items-center justify-center rounded-md text-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"
            :disabled="!canGoNext || pending"
            :title="t('pagination.nextPage')"
            type="button"
            @click="goToNextPage"
          >
            ›
          </button>
        </div>
      </div>
    </div>

    <UiConfirmModal
      :cancel-label="t('actions.no')"
      :confirm-label="t('actions.yes')"
      :error="deleteError"
      :message="t('deleteModal.message')"
      :open="postPendingDelete !== null"
      :pending="isDeleting"
      :title="t('deleteModal.title')"
      @cancel="closeDeleteModal"
      @confirm="confirmDelete"
    />
  </section>
</template>
