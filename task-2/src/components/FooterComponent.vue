<script>
import { mapStores } from 'pinia'
import { useMainStore } from '@/stores/mainStore'

export default {
  name: 'FooterComponent',
  computed: {
    ...mapStores(useMainStore)
  }
}
</script>

<template>
  <footer class="bg-light border-top py-3 text-center">
    <p class="mb-0">{{ mainStore.footerText }}</p>
  </footer>
</template>
