<script setup>
import { useAuctionStore } from '@/stores/auctionStore'

const store = useAuctionStore()
</script>

<template>
  <section id="about" class="about">
    <div class="about__column">
      <div class="about__logo">
        <a>
          <img
            class="about__logo-image"
            :src="store.images.logoWhite"
            alt="Логотип проекта"
          />
        </a>
      </div>
    </div>
    <div class="about__column about__text-container">
      <h2 class="about__title">Об аукционе</h2>
      <ul class="about__text-list">
        <li>
          <p class="about__text">
            Здесь вы не встретите очередное пафосное собрание невероятно
            дорогого антиквариата. Наши лоты вообще не должны были попасть ни на
            один аукцион. Потому что кому нужен дневник девочки-подростка или
            картина, которую может нарисовать даже ребёнок? Кому нужны все эти
            странные вещи, созданные любителями?
          </p>
        </li>
        <li>
          <p class="about__text">
            Слишком сложные или, наоборот, слишком простые. Опережающие своё
            время. В пух и прах растерзанные критиками. Непринятые и непонятые.
            Когда-то они казались просто неудачными. Но, несмотря на критику,
            кажущуюся простоту или сложность, сейчас без этих лотов невозможно
            представить современную культуру. Когда в эти вещи не верил никто,
            продолжали верить их создатели. И сейчас эти лоты стали культовыми.
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>
