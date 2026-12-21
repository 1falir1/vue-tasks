<script setup>
import { useShopStore } from '@/stores/shopStore'

const store = useShopStore()
</script>

<template>
  <section>
    <h1 class="mb-4">Каталог товаров</h1>
    <div class="row g-4">
      <div v-for="product in store.products" :key="product.id" class="col-md-4">
        <div class="card h-100">
          <img :src="product.image" :alt="product.name" class="card-img-top product-image" />
          <div class="card-body d-flex flex-column justify-content-between">
            <div>
              <h5 class="card-title">{{ product.name }}</h5>
              <p class="card-text text-muted">{{ product.description }}</p>
              <p class="fw-bold">{{ product.price }} ₽</p>
            </div>
            <button class="btn btn-primary" @click="store.addToCart(product)">
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
