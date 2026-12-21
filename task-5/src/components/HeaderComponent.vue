<script setup>
import { useAuctionStore } from '@/stores/auctionStore'

const store = useAuctionStore()
</script>

<template>
  <header class="header">
    <nav>
      <ul class="menu_header">
        <li class="menu-item menu-item_active">
          <a href="#">главная</a>
        </li>
        <li class="menu-item">
          <a href="#lots">посмотреть лоты</a>
        </li>
        <li class="menu-item">
          <a href="#about">об аукционе</a>
        </li>
      </ul>
    </nav>
    <a class="header_logo">
      <img
        class="header_logo-image"
        :src="store.images.logoBlack"
        alt="Логотип проекта"
      />
    </a>
    <address class="address">
      <ul class="address_list">
        <li class="address_list-item address_list-item-underlined">
          <a href="tel:+99995555555">+9 999 555 5555</a>
        </li>
        <li class="address_list-item address_list-item-underlined">
          <a href="mailto:info@sobaka.ge">info@sobaka.ge</a>
        </li>
        <li class="address_list-item">
          <a>наб. Принсенграхт 263- <br />265, Амстердам</a>
        </li>
      </ul>
    </address>
  </header>
</template>
