<script setup lang="ts">
import type { PostInput } from '~/composables/usePosts'

const props = withDefaults(
  defineProps<{
    initialValue?: PostInput
    submitLabel: string
  }>(),
  {
    initialValue: () => ({
      title: '',
      body: ''
    })
  }
)

const emit = defineEmits<{
  submit: [value: PostInput]
}>()

const { t } = useLocale()
const title = shallowRef(props.initialValue.title)
const body = shallowRef(props.initialValue.body)

const canSubmit = computed(
  () => title.value.trim() !== '' && body.value.trim() !== ''
)

function handleSubmit() {
  if (!canSubmit.value) {
    return
  }

  emit('submit', {
    title: title.value.trim(),
    body: body.value.trim()
  })
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="handleSubmit">
    <div class="space-y-2">
      <label class="block text-sm font-medium text-slate-700" for="post-title">
        {{ t('form.title') }}
      </label>
      <input
        id="post-title"
        v-model="title"
        class="block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 shadow-sm transition placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-200"
        maxlength="120"
        required
        type="text"
      />
    </div>

    <div class="space-y-2">
      <label class="block text-sm font-medium text-slate-700" for="post-body">
        {{ t('form.body') }}
      </label>
      <textarea
        id="post-body"
        v-model="body"
        class="min-h-40 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 shadow-sm transition placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-200"
        required
      />
    </div>

    <div class="flex items-center gap-3">
      <button
        class="inline-flex items-center justify-center rounded-md bg-sky-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:bg-slate-300"
        :disabled="!canSubmit"
        type="submit"
      >
        {{ submitLabel }}
      </button>
      <NuxtLink
        class="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        to="/"
      >
        {{ t('actions.cancel') }}
      </NuxtLink>
    </div>
  </form>
</template>
