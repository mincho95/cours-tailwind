<script setup>
defineProps({
  strong: Boolean
})
</script>

<template>
  <div
    class="flex flex-col gap-3 h-card p-2.25 bg-white border rounded-lg xl:w-card"
    :class="strong ? 'border-border-strong' : 'border-border'"
  >
    <slot />
  </div>
</template>
