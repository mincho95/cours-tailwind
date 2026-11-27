<script setup>
import { SquarePlus } from 'lucide-vue-next'

defineProps({
  label: String
})
</script>

<template>
  <button
    class="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium"
    style="line-height: 24px"
  >
    <SquarePlus :size="16" :stroke-width="1.5" />
    {{ label }}
  </button>
</template>
