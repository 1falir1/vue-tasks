<script setup>
import { onMounted } from 'vue'
import { useMainStore } from './stores/mainStore'
import HeaderComponent from './components/HeaderComponent.vue'
import FooterComponent from './components/FooterComponent.vue'
import CartModal from './components/CartModal.vue'

const store = useMainStore()

onMounted(() => {
  store.checkAuth()
})
</script>

<template>
  <div :class="['app-layout', store.isDark ? 'theme-dark' : 'theme-light']">
    <div v-if="!store.isAuthorized" class="container py-5" style="max-width: 400px">
      <h2 class="mb-3">Вход</h2>
      <form @submit.prevent="store.login()" class="d-flex flex-column gap-3">
        <div>
          <label class="form-label">Логин (admin)</label>
          <input v-model="store.loginInput" type="text" class="form-control" required />
        </div>
        <div>
          <label class="form-label">Пароль (123)</label>
          <input v-model="store.passwordInput" type="password" class="form-control" required />
        </div>
        <p v-if="store.authError" class="text-danger mb-0">{{ store.authError }}</p>
        <button type="submit" class="btn btn-primary">Войти</button>
      </form>
    </div>

    <template v-else>
      <HeaderComponent />
      <main class="app-content container py-4">
        <RouterView />
      </main>
      <FooterComponent />
      <CartModal v-if="store.isCartOpen" />
    </template>
  </div>
</template>
