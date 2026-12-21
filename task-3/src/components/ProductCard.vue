<script setup>
import { useMainStore } from '@/stores/mainStore'

defineProps({
  product: {
    type: Object,
    required: true
  }
})

const store = useMainStore()
</script>

<template>
  <div class="card h-100">
    <img :src="product.image" :alt="product.title" class="card-img-top" loading="lazy" />
    <div class="card-body d-flex flex-column justify-content-between">
      <div>
        <h5 class="card-title">{{ product.title }}</h5>
        <p class="card-text">{{ product.price }} ₽</p>
      </div>
      <button class="btn btn-primary" @click="store.addToCart(product)">Добавить в корзину</button>
    </div>
  </div>
</template>
