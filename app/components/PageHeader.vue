<script setup>
defineProps({
  title: String
})
</script>

<template>
  <header class="flex items-center gap-2.5 px-4 pt-4 pb-3.75 border-b border-border-subtle">
    <h1 class="flex flex-1 items-center h-7 font-public font-semibold text-2xl text-ink" style="letter-spacing: -0.144px">
      {{ title }}
    </h1>
    <Button label="Create catalog" />
  </header>
</template>
