<template>
  <div class="card">
    <img :src="product.image" />
    <h2>{{ product.name }}</h2>
    <p>{{ product.price }}$</p>

    <button @click="addToCart">В корзину</button>

    <button @click="toggleFav">
      {{ isFav ? '💔 Убрать' : '❤ В избранное' }}
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { store } from '../../store/store'
const props = defineProps(['product'])

const addToCart = () => {
  store.addToCart(props.product)
}

const toggleFav = () => {
  store.toggleFavorite(props.product)
  console.log(store.favorites)
}

const isFav = computed(() =>
  store.favorites.some(p => p.id === props.product.id)
)
</script>

<style scoped>
.card {
  background: linear-gradient(145deg, #0a0a0a, #111);
  border-radius: 20px;
  padding: 20px;
  width: 260px;
  transition: 0.4s;
  box-shadow: 0 0 20px rgba(255,255,255,0.05);
}

.card:hover {
  transform: translateY(-10px) scale(1.03);
  box-shadow: 0 0 30px rgba(255,255,255,0.2);
}

img {
  width: 100%;
  height: 180px;
  object-fit: contain;
  margin-bottom: 15px;
}

h2 {
  font-size: 20px;
  margin-bottom: 10px;
}

p {
  font-size: 18px;
  margin-bottom: 15px;
}

button {
  margin: 5px;
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}
</style>
