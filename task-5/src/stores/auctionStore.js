import { defineStore } from 'pinia'

export const useAuctionStore = defineStore('auction', {
  state: () => ({
    images: {
      logoBlack: '/images/logo-black.svg',
      logoWhite: '/images/logo-white.svg',
      cover: '/images/cover.jpg'
    },
    lots: [
      {
        id: 1,
        title: 'Фильм режиссёра, который бросил киношколу',
        text: 'Не просто бросил, а ушёл с первой лекции. Какой была бы ваша ставка, если бы вы не знали, что режиссёр — Пол Томас Андерсон?',
        image: '/images/card-lot-01.jpg'
      },
      {
        id: 2,
        title: 'Книга, где описан один скучный день из жизни рекламного агента',
        text: 'Объёмом почти в тысячу страниц. Иногда без знаков препинания и с переходами на древнеанглийский. В ней одновременно рассказывается о 16 июня 1904 года и об истории литературы, начиная с античных времён. И это всё накладывается на эпическую поэму Гомера. Сколько бы вы поставили на «Улисса» Джеймса Джойса?',
        image: '/images/card-lot-02.jpg'
      },
      {
        id: 3,
        title: 'Картина, которую повторит даже 5-летний сын маминой подруги',
        text: 'Ну действительно, там линия, тут кружочек, а здесь и вовсе что-то похожее на инфузорию-туфельку. Никаких полей, лесов, котиков... Сколько бы вы на такое поставили, если бы не знали, что это — одна из революционных работ Кандинского?',
        image: '/images/card-lot-03.jpg'
      }
    ],
    socialLinks: [
      { name: 'VK', url: '#', image: '/images/vk.svg', alt: 'Ссылка на VK' },
      { name: 'YouTube', url: '#', image: '/images/yt.svg', alt: 'Ссылка на YouTube' },
      { name: 'Pinterest', url: '#', image: '/images/pinterest.svg', alt: 'Ссылка на Pinterest' }
    ],
    isBidFormOpen: false,
    bidForm: {
      name: '',
      amount: ''
    },
    lastBidMessage: '',
    cookiesAccepted: false
  }),
  actions: {
    openBidForm() {
      this.isBidFormOpen = true
    },
    closeBidForm() {
      this.isBidFormOpen = false
    },
    submitBid() {
      this.lastBidMessage = `Ставка от ${this.bidForm.name} на сумму ${this.bidForm.amount} ₽ принята!`
      this.bidForm.name = ''
      this.bidForm.amount = ''
    },
    checkCookies() {
      this.cookiesAccepted = localStorage.getItem('cookiesAccepted') === 'true'
    },
    acceptCookies() {
      localStorage.setItem('cookiesAccepted', 'true')
      this.cookiesAccepted = true
    }
  }
})
