<script setup>
import { computed } from 'vue'
import { useMainStore } from '@/stores/mainStore'

const store = useMainStore()
const cartItems = computed(() => store.cart)
</script>

<template>
  <div class="cart-backdrop">
    <div :class="['cart-modal p-4 shadow', store.isDark ? 'bg-dark text-white' : 'bg-white text-dark']">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4 class="mb-0">Корзина</h4>
        <button class="btn btn-sm btn-secondary" @click="store.closeCart()">Закрыть</button>
      </div>
      <p v-if="cartItems.length === 0">Корзина пуста</p>
      <ul v-else class="list-group">
        <li
          v-for="(item, index) in cartItems"
          :key="index"
          class="list-group-item d-flex justify-content-between"
        >
          <span>{{ item.title }}</span>
          <span>{{ item.price }} ₽</span>
        </li>
      </ul>
    </div>
  </div>
</template>
