<script setup>
import { Ellipsis } from 'lucide-vue-next'

defineProps({
  title: String,
  tags: Array,
  date: String,
  products: Number
})
</script>

<template>
  <Card>
    <div class="flex flex-1 items-center gap-2">
      <h2 class="flex-1 text-lg font-semibold text-black">{{ title }}</h2>
      <button class="p-3 rounded-full text-icon" aria-label="More options">
        <Ellipsis :size="16" :stroke-width="1" />
      </button>
    </div>

    <div class="flex flex-col gap-3 text-xs">
      <div class="flex gap-2">
        <Badge v-for="tag in tags" :key="tag">{{ tag }}</Badge>
      </div>
      <div>
        <p class="flex gap-1 py-1 text-muted">
          <span>Created on</span>
          <span>{{ date }}</span>
        </p>
        <p class="py-1 font-medium text-ink">{{ products }} products</p>
      </div>
    </div>
  </Card>
</template>
