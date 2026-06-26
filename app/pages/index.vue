<script setup lang="ts">
const { listPosts } = usePosts()
const { t } = useLocale()
const page = shallowRef(1)
const limit = shallowRef(5)
const {
  data: postList,
  error,
  pending
} = await useAsyncData(
  'posts',
  () =>
    listPosts({
      page: page.value,
      limit: limit.value
    }),
  {
    watch: [page, limit]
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

useHead({
  title: computed(() => `${t('pages.posts.title')} | ${t('app.name')}`)
})

function handleLimitChange(event: Event) {
  const select = event.target as HTMLSelectElement

  limit.value = Number(select.value)
  page.value = 1
}

function goToPreviousPage() {
  if (!canGoPrevious.value) {
    return
  }

  page.value -= 1
}

function goToNextPage() {
  if (!canGoNext.value) {
    return
  }

  page.value += 1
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

      <NuxtLink
        class="inline-flex items-center justify-center rounded-md bg-sky-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        to="/create"
      >
        {{ t('actions.createPost') }}
      </NuxtLink>
    </div>

    <div
      class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
    >
      <div v-if="pending" class="px-4 py-6 text-sm text-slate-600">
        Loading...
      </div>
      <div v-else-if="error" class="px-4 py-6 text-sm text-red-700">
        {{ error.message }}
      </div>
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead class="bg-slate-100 text-xs uppercase text-slate-600">
            <tr>
              <th class="w-20 px-4 py-3 font-semibold" scope="col">
                {{ t('table.id') }}
              </th>
              <th class="px-4 py-3 font-semibold" scope="col">
                {{ t('table.title') }}
              </th>
              <th class="w-44 px-4 py-3 font-semibold" scope="col">
                {{ t('table.actions') }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            <tr v-for="post in posts" :key="post.id">
              <td class="px-4 py-4 font-medium text-slate-700">
                {{ post.id }}
              </td>
              <td class="px-4 py-4 text-slate-950">
                {{ post.title }}
              </td>
              <td class="px-4 py-4">
                <div class="flex items-center gap-3">
                  <NuxtLink
                    class="font-medium text-sky-700 hover:text-sky-900"
                    :to="`/${post.id}`"
                  >
                    {{ t('actions.detail') }}
                  </NuxtLink>
                  <NuxtLink
                    class="font-medium text-slate-700 hover:text-slate-950"
                    :to="`/${post.id}/edit`"
                  >
                    {{ t('actions.edit') }}
                  </NuxtLink>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        class="flex flex-col gap-4 border-t border-slate-200 px-4 py-4 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-end"
      >
        <label class="flex items-center gap-3">
          <span>{{ t('pagination.itemsPerPage') }}</span>
          <select
            class="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-950 shadow-sm transition focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-200"
            :value="limit"
            @change="handleLimitChange"
          >
            <option
              v-for="pageSize in pageSizeOptions"
              :key="pageSize"
              :value="pageSize"
            >
              {{ pageSize }}
            </option>
          </select>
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
  </section>
</template>
