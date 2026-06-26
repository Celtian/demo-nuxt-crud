<script setup lang="ts">
const { sortedPosts } = usePosts()
const { t } = useLocale()

useHead({
  title: computed(() => `${t('pages.posts.title')} | ${t('app.name')}`)
})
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
            <tr v-for="post in sortedPosts" :key="post.id">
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
    </div>
  </section>
</template>
