<script setup>
import { useMainStore } from '@/stores/mainStore'

const store = useMainStore()
</script>

<template>
  <section style="max-width: 500px">
    <h1 class="mb-3">Отправка данных</h1>
    <form @submit.prevent="store.sendPost()" class="d-flex flex-column gap-3">
      <div>
        <label class="form-label">Заголовок</label>
        <input v-model="store.formData.title" type="text" class="form-control" required />
      </div>
      <div>
        <label class="form-label">Сообщение</label>
        <textarea v-model="store.formData.body" class="form-control" rows="3" required></textarea>
      </div>
      <button type="submit" class="btn btn-primary">Отправить</button>
    </form>

    <div v-if="store.sentResponse" class="alert alert-success mt-4">
      <p class="mb-1">Ответ сервера:</p>
      <pre class="mb-0">{{ store.sentResponse }}</pre>
    </div>
  </section>
</template>
