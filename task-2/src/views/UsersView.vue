<script>
import { mapStores } from 'pinia'
import { useMainStore } from '@/stores/mainStore'

export default {
  name: 'UsersView',
  computed: {
    ...mapStores(useMainStore)
  },
  created() {
    this.mainStore.fetchUsers()
  }
}
</script>

<template>
  <section>
    <h1 class="mb-3">Список пользователей</h1>
    <p v-if="mainStore.loadingUsers">Загрузка...</p>
    <ul v-else class="list-group">
      <li v-for="user in mainStore.users" :key="user.id" class="list-group-item">
        {{ user.name }} ({{ user.email }})
      </li>
    </ul>
  </section>
</template>
