<script>
export default {
  name: 'HeaderComponent'
}
</script>

<template>
  <header class="header">
    <nav class="nav">
      <RouterLink to="/">Главная</RouterLink>
      <RouterLink to="/users">Пользователи</RouterLink>
      <RouterLink to="/posts">Посты</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.header {
  background-color: #2c3e50;
  padding: 15px 20px;
}

.nav {
  display: flex;
  gap: 20px;
}

.nav a {
  color: #ffffff;
  text-decoration: none;
}

.nav a.router-link-active {
  text-decoration: underline;
}
</style>
