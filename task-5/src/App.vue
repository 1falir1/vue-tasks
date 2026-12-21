<script setup>
import { onMounted } from 'vue'
import { useAuctionStore } from './stores/auctionStore'
import HeaderComponent from './components/HeaderComponent.vue'
import CoverSection from './components/CoverSection.vue'
import LotsSection from './components/LotsSection.vue'
import AboutSection from './components/AboutSection.vue'
import FooterComponent from './components/FooterComponent.vue'
import CookieBanner from './components/CookieBanner.vue'

const store = useAuctionStore()

onMounted(() => {
  store.checkCookies()
})
</script>

<template>
  <div>
    <HeaderComponent />
    <main class="main-container">
      <CoverSection />
      <LotsSection />
      <AboutSection />
    </main>
    <FooterComponent />
    <CookieBanner v-if="!store.cookiesAccepted" />
  </div>
</template>
