<script setup>
import { useMainStore } from '@/stores/mainStore'

const store = useMainStore()
</script>

<template>
  <header class="bg-dark text-white">
    <nav class="container navbar navbar-expand navbar-dark justify-content-between">
      <div class="navbar-nav gap-3">
        <RouterLink class="nav-link" to="/">Главная</RouterLink>
        <RouterLink class="nav-link" to="/catalog">Каталог</RouterLink>
        <RouterLink class="nav-link" to="/form">Форма</RouterLink>
      </div>
      <div class="d-flex align-items-center gap-3">
        <button class="btn btn-sm btn-outline-light" @click="store.toggleTheme()">
          {{ store.isDark ? 'Светлая тема' : 'Тёмная тема' }}
        </button>
        <a
          href="#"
          class="text-white text-decoration-none fs-5"
          @click.prevent="store.openCart()"
        >
          🛒 {{ store.cart.length }}
        </a>
      </div>
    </nav>
  </header>
</template>
