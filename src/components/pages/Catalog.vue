<script setup>
import { ref, computed } from 'vue'
import { store } from '../../store/store'

const search = ref('')
const selectedCategory = ref('all') // 👈 ВАЖНО: по умолчанию ВСЕ

const categories = [
  { name: 'Все', value: 'all' },
  { name: 'Телефоны', value: 'phone' },
  { name: 'Ноутбуки', value: 'laptop' },
  { name: 'Наушники', value: 'audio' },
  { name: 'Часы', value: 'watch' }
]

// 🔥 фильтрация + поиск
const filteredProducts = computed(() => {
  return store.products.filter(product => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.value.toLowerCase())

    const matchCategory =
      selectedCategory.value === 'all' ||
      product.category === selectedCategory.value

    return matchSearch && matchCategory
  })
})
</script>

<template>
  <div class="catalog">

    <!-- 🔍 ПОИСК -->
    <input
      v-model="search"
      placeholder="Поиск товара..."
      class="search"
    />

    <!-- 🔥 КАТЕГОРИИ -->
    <div class="categories">
      <button
        v-for="cat in categories"
        :key="cat.value"
        @click="selectedCategory = cat.value"
        :class="{ active: selectedCategory === cat.value }"
      >
        {{ cat.name }}
      </button>
    </div>

    <!-- 🛍 ТОВАРЫ -->
    <div class="products">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="card"
      >
        <img :src="product.image" />

        <h3>{{ product.name }}</h3>
        <p>${{ product.price }}</p>

        <button @click="store.addToCart(product)">
          В корзину
        </button>

        <button @click="store.toggleFavorite(product)">
          ❤️
        </button>
      </div>
    </div>

  </div>
</template>

<style scoped>
.catalog {
  padding: 20px;
}

/* 🔍 поиск */
.search {
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
}

/* 🔥 категории */
.categories {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.categories button {
  padding: 10px 15px;
  border: none;
  cursor: pointer;
  background: #eee;
}

.categories .active {
  background: black;
  color: white;
}

/* 🛍 товары */
.products {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.card {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: center;
}

.card img {
  width: 100%;
}
</style>