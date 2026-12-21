<script setup>
import { computed, defineAsyncComponent, onMounted, onUnmounted, ref } from 'vue'
import { useMainStore } from '@/stores/mainStore'

const ProductCard = defineAsyncComponent(() => import('@/components/ProductCard.vue'))

const store = useMainStore()
const sentinel = ref(null)
let observer = null

const visibleProducts = computed(() => store.products.slice(0, store.visibleCount))

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      store.loadMoreProducts()
    }
  })
  if (sentinel.value) {
    observer.observe(sentinel.value)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<template>
  <section>
    <h1 class="mb-4">Каталог товаров</h1>
    <div class="row g-3">
      <div v-for="product in visibleProducts" :key="product.id" class="col-md-4">
        <ProductCard :product="product" />
      </div>
    </div>
    <div ref="sentinel" class="py-3 text-center">
      <span v-if="store.visibleCount < store.products.length">Загрузка...</span>
    </div>
  </section>
</template>
