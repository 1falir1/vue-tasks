<script setup>
import { useAuctionStore } from '@/stores/auctionStore'

const store = useAuctionStore()
</script>

<template>
  <footer class="footer">
    <address class="address">
      <ul class="address_list">
        <li class="address_list-item address_list-item-underlined">
          <a href="tel:+99995555555">+9 999 555 5555</a>
        </li>
        <li class="address_list-item address_list-item-underlined">
          <a href="mailto:info@sobaka.ge">info@sobaka.ge</a>
        </li>
        <li class="address_list-item">
          <a>наб. Принсенграхт 263-265, <br />Амстердам</a>
        </li>
      </ul>
    </address>
    <nav>
      <ul class="menu_footer">
        <li class="menu-item menu-item_footer menu-item_active">
          <a href="#">главная</a>
        </li>
        <li class="menu-item menu-item_footer">
          <a href="#lots">посмотреть лоты</a>
        </li>
        <li class="menu-item menu-item_footer">
          <a href="#about">об аукционе</a>
        </li>
      </ul>
    </nav>
    <ul class="footer__links">
      <li v-for="social in store.socialLinks" :key="social.name">
        <a :href="social.url">
          <img
            class="footer__social-icon"
            :src="social.image"
            :alt="social.alt"
          />
        </a>
      </li>
    </ul>
  </footer>
</template>
