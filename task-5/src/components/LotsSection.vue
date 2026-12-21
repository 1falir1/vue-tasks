<script setup>
import { useAuctionStore } from '@/stores/auctionStore'

const store = useAuctionStore()
</script>

<template>
  <section id="lots" class="lots">
    <h2 class="lots-header">Лоты</h2>
    <div class="lots-container">
      <ul class="lots-list">
        <li v-for="lot in store.lots" :key="lot.id" class="card">
          <a class="card-link" href="#">
            <article
              class="card-article"
              :style="{ backgroundImage: `url(${lot.image})` }"
            >
              <div class="overlay"></div>
              <h3 class="card-title">{{ lot.title }}</h3>
              <p class="card-text">{{ lot.text }}</p>
            </article>
          </a>
        </li>
      </ul>
    </div>
    <a class="lots-link" href="#">посмотреть больше</a>
  </section>
</template>
