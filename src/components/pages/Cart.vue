<template>
  <div class="cart">
    <h1>Корзина</h1>

    <div v-if="store.cart.length === 0">
      Пусто 😢
    </div>

    <div v-for="item in store.cart" :key="item.id" class="item">
      <img :src="item.image" width="80" />

      <div class="info">
        <h3>{{ item.name }}</h3>
        <p>{{ item.price }}$</p>

        <div class="qty">
          <button @click="store.decreaseQty(item.id)">-</button>
          <span>{{ item.qty }}</span>
          <button @click="store.increaseQty(item.id)">+</button>
        </div>

        <p>Сумма: {{ item.price * item.qty }}$</p>

        <button @click="store.removeFromCart(item.id)">
          Удалить
        </button>
      </div>
    </div>

    <hr />

    <!-- 💰 ИТОГО -->
    <h2>Итого: {{ total }}$</h2>

    <!-- 💳 ОПЛАТА -->
    <div class="payment">
      <h3>Способ оплаты</h3>

      <select v-model="payment">
        <option disabled value="">Выберите способ</option>
        <option>Карта 💳</option>
        <option>Apple Pay 🍏</option>
        <option>Google Pay 🤖</option>
      </select>

      <button class="pay" @click="pay">
        Оплатить
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { store } from '../../store/store'

const payment = ref('')

const total = computed(() =>
  store.cart.reduce((sum, item) => sum + item.price * item.qty, 0)
)

const pay = () => {
  if (!payment.value) {
    alert('Выберите способ оплаты')
    return
  }

  alert(`Оплата ${total.value}$ через ${payment.value} прошла успешно 🎉`)

  // очистка корзины
  store.cart = []
  payment.value = ''
}
</script>

<style scoped>
.cart {
  max-width: 700px;
  margin: auto;
  padding: 20px;
}

.item {
  display: flex;
  gap: 15px;
  background: #111;
  padding: 15px;
  margin: 10px 0;
  border-radius: 10px;
}

.qty {
  display: flex;
  gap: 10px;
  align-items: center;
  margin: 10px 0;
}

.payment {
  margin-top: 20px;
  padding: 15px;
  background: #0d0d0d;
  border-radius: 10px;
}

select {
  width: 100%;
  padding: 10px;
  margin: 10px 0;
}

.pay {
  width: 100%;
  padding: 12px;
  background: white;
  color: black;
  font-weight: bold;
  cursor: pointer;
}
</style>