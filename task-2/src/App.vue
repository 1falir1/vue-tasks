<script setup>
import HeaderComponent from './components/HeaderComponent.vue'
import FooterComponent from './components/FooterComponent.vue'
</script>

<template>
  <div class="app-layout">
    <HeaderComponent />
    <main class="app-content container py-4">
      <RouterView />
    </main>
    <FooterComponent />
  </div>
</template>
