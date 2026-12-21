import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    footerText: 'SPA приложение на Vue 3 + Pinia',
    homeTitle: 'Космос и Солнечная система',
    homeParagraphs: [
      'Солнечная система состоит из Солнца и всех космических объектов, которые вращаются вокруг него.',
      'В неё входят восемь планет, карликовые планеты, спутники, астероиды и кометы.',
      'Изучение космоса помогает человечеству лучше понимать происхождение Вселенной и законы физики.'
    ],
    users: [],
    loadingUsers: false,
    posts: [],
    loadingPosts: false
  }),
  actions: {
    async fetchUsers() {
      this.loadingUsers = true
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      this.users = await response.json()
      this.loadingUsers = false
    },
    async fetchPosts() {
      this.loadingPosts = true
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
      this.posts = await response.json()
      this.loadingPosts = false
    }
  }
})
