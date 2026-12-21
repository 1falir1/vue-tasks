<script setup>
import { onMounted } from 'vue'
import { useMainStore } from '@/stores/mainStore'

const store = useMainStore()

onMounted(() => {
  store.fetchPosts()
})
</script>

<template>
  <section>
    <h1 class="mb-3">Список постов</h1>
    <p v-if="store.loadingPosts">Загрузка...</p>
    <div v-else class="d-flex flex-column gap-3">
      <div v-for="post in store.posts" :key="post.id" class="card p-3">
        <h5 class="card-title">{{ post.title }}</h5>
        <p class="card-text mb-0">{{ post.body }}</p>
      </div>
    </div>
  </section>
</template>
