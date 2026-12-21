import { defineStore } from 'pinia'

const productsList = Array.from({ length: 30 }, (_, index) => ({
  id: index + 1,
  title: `Товар №${index + 1}`,
  price: (index + 1) * 100,
  image: `https://picsum.photos/seed/product-${index + 1}/300/200`
}))

export const useMainStore = defineStore('main', {
  state: () => ({
    isDark: false,
    authData: {
      user: 'admin',
      password: '123'
    },
    loginInput: '',
    passwordInput: '',
    isAuthorized: false,
    authError: '',
    homeTitle: 'Главная страница',
    homeText: 'Добро пожаловать в приложение на Vue 3 с темой, авторизацией, формой, lazy-loading и корзиной.',
    products: productsList,
    visibleCount: 6,
    cart: [],
    isCartOpen: false,
    formData: {
      title: '',
      body: ''
    },
    sentResponse: null
  }),
  actions: {
    toggleTheme() {
      this.isDark = !this.isDark
    },
    checkAuth() {
      const savedPassword = localStorage.getItem('password')
      if (savedPassword && savedPassword === this.authData.password) {
        this.isAuthorized = true
      }
    },
    login() {
      if (
        this.loginInput === this.authData.user &&
        this.passwordInput === this.authData.password
      ) {
        localStorage.setItem('password', this.passwordInput)
        this.isAuthorized = true
        this.authError = ''
      } else {
        this.authError = 'Неверный логин или пароль'
      }
    },
    addToCart(product) {
      this.cart.push(product)
    },
    openCart() {
      this.isCartOpen = true
    },
    closeCart() {
      this.isCartOpen = false
    },
    loadMoreProducts() {
      if (this.visibleCount < this.products.length) {
        this.visibleCount += 6
      }
    },
    async sendPost() {
      const payload = {
        title: this.formData.title,
        body: this.formData.body,
        userId: 1
      }
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: {
          'Content-type': 'application/json; charset=UTF-8'
        }
      })
      this.sentResponse = await response.json()
      this.formData.title = ''
      this.formData.body = ''
    }
  }
})
