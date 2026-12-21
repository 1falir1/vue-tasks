<script>
export default {
  name: 'HeaderComponent'
}
</script>

<template>
  <header class="bg-dark text-white">
    <nav class="container navbar navbar-expand navbar-dark">
      <div class="navbar-nav gap-3">
        <RouterLink class="nav-link" to="/">Главная</RouterLink>
        <RouterLink class="nav-link" to="/users">Пользователи</RouterLink>
        <RouterLink class="nav-link" to="/posts">Посты</RouterLink>
      </div>
    </nav>
  </header>
</template>
