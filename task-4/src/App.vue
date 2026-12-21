<script setup>
import { useShopStore } from './stores/shopStore'

const store = useShopStore()
</script>

<template>
  <div>
    <header class="bg-dark text-white">
      <nav class="container navbar navbar-expand navbar-dark justify-content-between">
        <RouterLink class="navbar-brand" to="/">Мини-магазин</RouterLink>
        <div class="navbar-nav gap-3">
          <RouterLink class="nav-link" to="/">Каталог</RouterLink>
          <RouterLink class="nav-link" to="/cart">Корзина ({{ store.totalCount }})</RouterLink>
        </div>
      </nav>
    </header>
    <main class="container py-4">
      <RouterView />
    </main>
  </div>
</template>
