<script setup>
import { useMainStore } from '@/stores/mainStore'

const store = useMainStore()
</script>

<template>
  <section>
    <h1 class="mb-3">{{ store.homeTitle }}</h1>
    <p v-for="(text, index) in store.homeParagraphs" :key="index">{{ text }}</p>
  </section>
</template>
