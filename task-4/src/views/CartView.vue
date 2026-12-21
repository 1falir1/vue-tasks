<script setup>
import { useShopStore } from '@/stores/shopStore'

const store = useShopStore()
</script>

<template>
  <section>
    <h1 class="mb-4">Корзина</h1>

    <div v-if="store.orderSuccess" class="alert alert-success">
      Заказ успешно оформлен!
    </div>

    <p v-if="store.cart.length === 0">Корзина пуста.</p>

    <div v-else>
      <table class="table align-middle">
        <thead>
          <tr>
            <th>Товар</th>
            <th>Цена</th>
            <th>Количество</th>
            <th>Сумма</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in store.cart" :key="item.id">
            <td>{{ item.name }}</td>
            <td>{{ item.price }} ₽</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <button class="btn btn-sm btn-outline-secondary" @click="store.decreaseQuantity(item.id)">-</button>
                <span>{{ item.quantity }}</span>
                <button class="btn btn-sm btn-outline-secondary" @click="store.increaseQuantity(item.id)">+</button>
              </div>
            </td>
            <td>{{ item.price * item.quantity }} ₽</td>
            <td>
              <button class="btn btn-sm btn-danger" @click="store.removeFromCart(item.id)">Удалить</button>
            </td>
          </tr>
        </tbody>
      </table>

      <p class="fs-5 fw-bold mb-4">Общая стоимость: {{ store.totalPrice }} ₽</p>

      <h2 class="h4 mb-3">Оформление заказа</h2>
      <form @submit.prevent="store.submitOrder()" class="d-flex flex-column gap-3" style="max-width: 450px">
        <div>
          <label class="form-label">Имя</label>
          <input v-model="store.orderForm.name" type="text" class="form-control" required />
        </div>
        <div>
          <label class="form-label">Телефон</label>
          <input v-model="store.orderForm.phone" type="tel" class="form-control" required />
        </div>
        <div>
          <label class="form-label">Адрес</label>
          <input v-model="store.orderForm.address" type="text" class="form-control" required />
        </div>
        <div class="form-check">
          <input
            id="agreeCheck"
            v-model="store.orderForm.agree"
            type="checkbox"
            class="form-check-input"
            required
          />
          <label for="agreeCheck" class="form-check-label">
            Согласен на обработку персональных данных
          </label>
        </div>
        <button type="submit" class="btn btn-success">Оформить заказ</button>
      </form>
    </div>
  </section>
</template>
