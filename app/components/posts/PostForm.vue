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
      <UiBaseInput
        id="post-title"
        v-model="title"
        maxlength="120"
        required
        type="text"
      />
    </div>

    <div class="space-y-2">
      <label class="block text-sm font-medium text-slate-700" for="post-body">
        {{ t('form.body') }}
      </label>
      <UiBaseTextarea id="post-body" v-model="body" required />
    </div>

    <div class="flex items-center gap-3">
      <UiBaseButton :disabled="!canSubmit" type="submit" variant="primary">
        {{ submitLabel }}
      </UiBaseButton>
      <UiBaseButton to="/">
        {{ t('actions.cancel') }}
      </UiBaseButton>
    </div>
  </form>
</template>
