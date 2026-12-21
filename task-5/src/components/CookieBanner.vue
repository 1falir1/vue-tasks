<script setup>
import { useAuctionStore } from '@/stores/auctionStore'

const store = useAuctionStore()
</script>

<template>
  <div class="cookie-banner">
    <p>Мы используем файлы cookie для улучшения работы сайта.</p>
    <button
      type="button"
      class="cookie-banner__button"
      @click="store.acceptCookies()"
    >
      Принять
    </button>
  </div>
</template>
