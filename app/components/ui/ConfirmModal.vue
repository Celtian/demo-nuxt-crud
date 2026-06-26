<script setup lang="ts">
defineProps<{
  cancelLabel: string
  confirmLabel: string
  error?: string
  message: string
  open: boolean
  pending?: boolean
  title: string
}>()

const emit = defineEmits<{
  cancel: []
  confirm: []
}>()
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4"
      role="presentation"
      @click.self="emit('cancel')"
    >
      <section
        aria-modal="true"
        class="w-full max-w-lg overflow-hidden rounded-md bg-white shadow-2xl"
        role="dialog"
      >
        <header class="border-b border-slate-200 px-6 py-4">
          <h2 class="text-2xl font-semibold text-slate-950">
            {{ title }}
          </h2>
        </header>

        <div class="px-6 py-6">
          <p class="text-xl text-slate-500">
            {{ message }}
          </p>
          <p v-if="error" class="mt-4 text-sm text-red-700">
            {{ error }}
          </p>
        </div>

        <footer
          class="flex justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4"
        >
          <UiBaseButton
            :disabled="pending"
            size="sm"
            type="button"
            @click="emit('cancel')"
          >
            {{ cancelLabel }}
          </UiBaseButton>
          <UiBaseButton
            :disabled="pending"
            size="sm"
            type="button"
            @click="emit('confirm')"
          >
            {{ confirmLabel }}
          </UiBaseButton>
        </footer>
      </section>
    </div>
  </Teleport>
</template>
