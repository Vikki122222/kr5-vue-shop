// Импортируем функции Vue Router для создания маршрутов и истории браузера.
import { createRouter, createWebHistory } from 'vue-router'

// Импортируем компоненты страниц, которые будут открываться по URL.
import HomePage from '../views/HomePage.vue'
import CatalogPage from '../views/CatalogPage.vue'
import ProductPage from '../views/ProductPage.vue'
import OrderPage from '../views/OrderPage.vue'
import CartPage from '../views/CartPage.vue'
import NotFoundPage from '../views/NotFoundPage.vue'

// Описываем все адреса приложения и соответствующие им страницы.
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage
  },
  {
    path: '/catalog',
    name: 'catalog',
    component: CatalogPage
  },
  {
    // :productId — динамический параметр, например /catalog/1.
    path: '/catalog/:productId',
    name: 'product',
    component: ProductPage
  },
  {
    path: '/order',
    name: 'order',
    component: OrderPage
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartPage
  },
  {
    // Последний маршрут перехватывает все неизвестные адреса.
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundPage
  }
]

// createWebHistory включает обычные URL без символа #.
const router = createRouter({
  history: createWebHistory(),
  routes
})

// Экспортируем router, чтобы подключить его в main.js.
export default router
