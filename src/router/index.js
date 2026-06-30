import { createRouter, createWebHistory } from 'vue-router'

import Home from '../components/pages/Home.vue'
import Catalog from '../components/pages/Catalog.vue'
import Cart from '../components/pages/Cart.vue'
import Favorites from '../components/pages/Favorites.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/catalog', component: Catalog },
  { path: '/cart', component: Cart },
 { path: '/favorites', component: Favorites }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router