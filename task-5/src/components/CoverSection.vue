<script setup>
import { useAuctionStore } from '@/stores/auctionStore'

const store = useAuctionStore()
</script>

<template>
  <section
    class="cover"
    :style="{ backgroundImage: `url(${store.images.cover})` }"
  >
    <div class="overlay"></div>
    <h1 class="cover__title">
      <span class="accent-span">ОНО</span>
      <span class="accent-span text-center">ТЕБЕ</span>
      <span class="accent-span text-right">НАДО</span>
    </h1>
    <div class="description">
      <p class="description-text">
        <span class="word_spacing-big">Аукцион </span>
        <span class="word_spacing-normal">вещей, </span>
        <span class="word_spacing-big">в </span>
        <span class="word_spacing-normal">которые </span>
        <span class="word_spacing-big">никто </span>
        <span class="word_spacing-normal">не </span>
        <span>верил</span>
      </p>
      <button class="button" type="button" @click="store.openBidForm()">
        Сделать ставку
      </button>
    </div>

    <div v-if="store.isBidFormOpen" class="bid-form-wrapper">
      <form class="bid-form" @submit.prevent="store.submitBid()">
        <input
          v-model="store.bidForm.name"
          type="text"
          class="bid-input"
          placeholder="Ваше имя"
          required
        />
        <input
          v-model="store.bidForm.amount"
          type="number"
          class="bid-input"
          placeholder="Сумма ставки"
          required
        />
        <button type="submit" class="bid-submit">Отправить</button>
        <button type="button" class="bid-cancel" @click="store.closeBidForm()">
          Закрыть
        </button>
      </form>
      <p v-if="store.lastBidMessage" class="bid-status">
        {{ store.lastBidMessage }}
      </p>
    </div>
  </section>
</template>
