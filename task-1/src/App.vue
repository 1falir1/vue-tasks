<script setup>
import HeaderComponent from './components/HeaderComponent.vue'
import FooterComponent from './components/FooterComponent.vue'
</script>

<template>
  <div class="app-layout">
    <HeaderComponent />
    <main class="content">
      <RouterView />
    </main>
    <FooterComponent />
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: sans-serif;
}

.content {
  flex: 1;
  padding: 20px;
}
</style>
