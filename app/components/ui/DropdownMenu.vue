<script setup lang="ts">
import type { CSSProperties } from 'vue'

defineOptions({
  inheritAttrs: false
})

const props = withDefaults(
  defineProps<{
    align?: 'end' | 'start'
    menuWidth?: number
    offset?: number
  }>(),
  {
    align: 'end',
    menuWidth: 176,
    offset: 4
  }
)

defineSlots<{
  default(props: { close: () => void }): unknown
  trigger(props: { isOpen: boolean; toggle: () => void }): unknown
}>()

const isOpen = shallowRef(false)
const trigger = useTemplateRef<HTMLElement>('trigger')
const menu = useTemplateRef<HTMLElement>('menu')
const menuStyle = shallowRef<CSSProperties>({
  left: '0px',
  top: '0px',
  width: `${props.menuWidth}px`
})

function updateMenuPosition() {
  const triggerElement = trigger.value

  if (!triggerElement || !import.meta.client) {
    return
  }

  const viewportPadding = 8
  const triggerRect = triggerElement.getBoundingClientRect()
  const initialLeft =
    props.align === 'end'
      ? triggerRect.right - props.menuWidth
      : triggerRect.left
  const left = Math.min(
    Math.max(viewportPadding, initialLeft),
    window.innerWidth - props.menuWidth - viewportPadding
  )
  const top = triggerRect.bottom + props.offset

  menuStyle.value = {
    left: `${left}px`,
    top: `${top}px`,
    width: `${props.menuWidth}px`
  }

  nextTick(() => {
    const menuElement = menu.value

    if (!menuElement) {
      return
    }

    const menuRect = menuElement.getBoundingClientRect()
    const bottomOverflow =
      menuRect.bottom - window.innerHeight + viewportPadding

    if (bottomOverflow <= 0) {
      return
    }

    menuStyle.value = {
      ...menuStyle.value,
      top: `${Math.max(
        viewportPadding,
        triggerRect.top - menuRect.height - props.offset
      )}px`
    }
  })
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    close()
  }
}

function addGlobalListeners() {
  if (!import.meta.client) {
    return
  }

  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('resize', updateMenuPosition)
  window.addEventListener('scroll', updateMenuPosition, true)
}

function removeGlobalListeners() {
  if (!import.meta.client) {
    return
  }

  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('resize', updateMenuPosition)
  window.removeEventListener('scroll', updateMenuPosition, true)
}

function open() {
  isOpen.value = true
  updateMenuPosition()
  addGlobalListeners()
}

function close() {
  isOpen.value = false
  removeGlobalListeners()
}

function toggle() {
  if (isOpen.value) {
    close()
    return
  }

  open()
}

onUnmounted(removeGlobalListeners)
</script>

<template>
  <span ref="trigger" class="inline-flex">
    <slot name="trigger" :is-open="isOpen" :toggle="toggle" />
  </span>

  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-40 bg-transparent"
      role="presentation"
      @click="close"
    />
    <div
      v-if="isOpen"
      ref="menu"
      v-bind="$attrs"
      class="fixed z-50 overflow-hidden rounded-md border border-slate-200 bg-white py-2 text-left shadow-lg"
      :style="menuStyle"
    >
      <slot :close="close" />
    </div>
  </Teleport>
</template>
