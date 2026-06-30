<template>
  <div class="fav">
    <h1>Избранное</h1>

    <div v-if="favorites.length === 0">
      Пусто 😢
    </div>

    <div v-for="item in favorites" :key="item.id" class="card">
      <img :src="item.image" width="80" />
      <p>{{ item.name }} - {{ item.price }}$</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { store } from '../../store/store'

// 🔥 ВАЖНО — делаем computed копию
const favorites = computed(() => store.favorites)
</script>

<style scoped>
.fav {
  max-width: 600px;
  margin: auto;
}

.card {
  background: #111;
  margin: 10px 0;
  padding: 10px;
  border-radius: 10px;
  display: flex;
  gap: 10px;
  align-items: center;
}
</style>
