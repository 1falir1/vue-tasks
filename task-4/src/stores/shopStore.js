import { defineStore } from 'pinia'

export const useShopStore = defineStore('shop', {
  state: () => ({
    products: [
      {
        id: 1,
        name: 'Наушники',
        description: 'Беспроводные наушники с чистым звуком',
        price: 2500,
        image: 'https://picsum.photos/seed/headphones/400/250'
      },
      {
        id: 2,
        name: 'Клавиатура',
        description: 'Компактная механическая клавиатура',
        price: 4200,
        image: 'https://picsum.photos/seed/keyboard/400/250'
      },
      {
        id: 3,
        name: 'Мышь',
        description: 'Удобная оптическая мышь для работы и игр',
        price: 1500,
        image: 'https://picsum.photos/seed/mouse/400/250'
      },
      {
        id: 4,
        name: 'Рюкзак',
        description: 'Городской рюкзак с отделением для ноутбука',
        price: 3100,
        image: 'https://picsum.photos/seed/backpack/400/250'
      },
      {
        id: 5,
        name: 'Термокружка',
        description: 'Сохраняет напиток горячим до 6 часов',
        price: 950,
        image: 'https://picsum.photos/seed/mug/400/250'
      },
      {
        id: 6,
        name: 'Настольная лампа',
        description: 'Светодиодная лампа с регулировкой яркости',
        price: 1800,
        image: 'https://picsum.photos/seed/lamp/400/250'
      }
    ],
    cart: [],
    orderForm: {
      name: '',
      phone: '',
      address: '',
      agree: false
    },
    orderSuccess: false
  }),
  getters: {
    totalCount: (state) => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: (state) => state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  },
  actions: {
    addToCart(product) {
      this.orderSuccess = false
      const existing = this.cart.find((item) => item.id === product.id)
      if (existing) {
        existing.quantity += 1
      } else {
        this.cart.push({ ...product, quantity: 1 })
      }
    },
    removeFromCart(id) {
      this.cart = this.cart.filter((item) => item.id !== id)
    },
    increaseQuantity(id) {
      const item = this.cart.find((entry) => entry.id === id)
      if (item) {
        item.quantity += 1
      }
    },
    decreaseQuantity(id) {
      const item = this.cart.find((entry) => entry.id === id)
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1
        } else {
          this.removeFromCart(id)
        }
      }
    },
    submitOrder() {
      if (!this.orderForm.agree || this.cart.length === 0) {
        return
      }
      this.cart = []
      this.orderForm.name = ''
      this.orderForm.phone = ''
      this.orderForm.address = ''
      this.orderForm.agree = false
      this.orderSuccess = true
    }
  }
})
