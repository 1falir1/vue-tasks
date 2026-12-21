<script setup>
import { useMainStore } from '@/stores/mainStore'

const store = useMainStore()
</script>

<template>
  <section>
    <h1 class="mb-3">{{ store.homeTitle }}</h1>
    <p>{{ store.homeText }}</p>
  </section>
</template>
