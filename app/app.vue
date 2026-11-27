<script setup>
const catalogs = [
  { title: 'Christmas 2024', tags: ['Sneakers', 'boots'], date: '12.27.2024', products: 254 },
  { title: 'A very big title for a catalog with many thing', tags: ['Sneakers', 'boots', 'Belt', 'Socks', '+3'], date: '12.27.2024', products: 254 }
]
</script>

<template>
  <div class="flex flex-col min-h-screen md:flex-row bg-background font-inter" style="-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale">
    <Menu />
    <main class="flex-1">
      <PageHeader title="My Catalogs" />
      <section class="flex flex-col gap-2.5 px-4 pb-8">
        <div class="h-7"></div>
        <div class="grid gap-2.5 lg:grid-cols-2 xl:grid-cols-3">
          <CreateCard class="lg:col-span-2 xl:col-span-1" />
          <CatalogCard v-for="catalog in catalogs" :key="catalog.title" v-bind="catalog" />
        </div>
      </section>
    </main>
  </div>
</template>
