<script setup>
import { ref, onMounted } from 'vue'

const posts = ref([])
const loading = ref(false)

async function fetchPosts() {
  loading.value = true
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
  posts.value = await response.json()
  loading.value = false
}

onMounted(() => {
  fetchPosts()
})
</script>

<template>
  <section>
    <h1>Список постов</h1>
    <p v-if="loading">Загрузка...</p>
    <ul v-else>
      <li v-for="post in posts" :key="post.id">
        <strong>{{ post.title }}</strong>
        <p>{{ post.body }}</p>
      </li>
    </ul>
  </section>
</template>
