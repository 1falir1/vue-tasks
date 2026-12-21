<script>
export default {
  name: 'UsersView',
  data() {
    return {
      users: [],
      loading: false
    }
  },
  created() {
    this.fetchUsers()
  },
  methods: {
    async fetchUsers() {
      this.loading = true
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      this.users = await response.json()
      this.loading = false
    }
  }
}
</script>

<template>
  <section>
    <h1>Список пользователей</h1>
    <p v-if="loading">Загрузка...</p>
    <ul v-else>
      <li v-for="user in users" :key="user.id">
        {{ user.name }} ({{ user.email }})
      </li>
    </ul>
  </section>
</template>
