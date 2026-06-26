<script setup lang="ts">
type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'icon'
type NativeButtonType = 'button' | 'submit' | 'reset'

defineOptions({
  inheritAttrs: false
})

const props = withDefaults(
  defineProps<{
    disabled?: boolean
    size?: ButtonSize
    to?: string
    type?: NativeButtonType
    variant?: ButtonVariant
  }>(),
  {
    disabled: false,
    size: 'md',
    to: undefined,
    type: 'button',
    variant: 'secondary'
  }
)

const baseClasses =
  'inline-flex items-center justify-center rounded-md font-semibold shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:opacity-60'

const variantClasses: Record<ButtonVariant, string> = {
  ghost:
    'border border-transparent bg-transparent text-slate-600 shadow-none hover:bg-slate-100 hover:text-slate-950 disabled:hover:bg-transparent',
  primary: 'bg-sky-700 text-white hover:bg-sky-800 disabled:bg-slate-300',
  secondary:
    'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
}

const sizeClasses: Record<ButtonSize, string> = {
  icon: 'h-10 w-10 text-lg',
  md: 'px-4 py-2 text-sm',
  sm: 'h-10 min-w-14 px-4 text-sm'
}

const buttonClasses = computed(() => [
  baseClasses,
  variantClasses[props.variant],
  sizeClasses[props.size]
])
</script>

<template>
  <NuxtLink
    v-if="to && !disabled"
    v-bind="$attrs"
    :class="buttonClasses"
    :to="to"
  >
    <slot />
  </NuxtLink>
  <span
    v-else-if="to"
    v-bind="$attrs"
    aria-disabled="true"
    :class="buttonClasses"
  >
    <slot />
  </span>
  <button
    v-else
    v-bind="$attrs"
    :class="buttonClasses"
    :disabled="disabled"
    :type="type"
  >
    <slot />
  </button>
</template>
