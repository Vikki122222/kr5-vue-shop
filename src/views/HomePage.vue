<template>
  <!-- Главная страница продолжает визуальную тему AEGIS COSPLAY из КР №4. -->
  <main class="vue-page">
    <section class="vue-home">
      <div class="vue-home__content">
        <p class="vue-home__eyebrow">AEGIS COSPLAY</p>
        <h1>Создай образ своего героя</h1>
        <p class="vue-home__text">
          Косплей-костюмы и аксессуары для фестивалей,
          фотосессий и ярких перевоплощений.
        </p>

        <!-- RouterLink меняет маршрут без полной перезагрузки приложения. -->
        <div class="vue-home__actions">
          <a class="vue-button" href="#popular" @click.prevent="scrollToPopular">
            Смотреть костюмы
          </a>
          <RouterLink class="vue-button vue-button--secondary" to="/order">
            Оставить заявку
          </RouterLink>
        </div>
      </div>

      <!-- Используем изображение из предыдущей версии магазина. -->
      <picture class="vue-home__visual">
        <source
          media="(max-width: 600px)"
          :srcset="`${baseUrl}images/hero-mobile.jpg`"
        >
        <source
          media="(max-width: 900px)"
          :srcset="`${baseUrl}images/hero-tablet.jpg`"
        >
        <img
          class="vue-home__image"
          :src="`${baseUrl}images/hero-desktop.jpg`"
          alt="Кот в фиолетовом костюме волшебника"
        >
      </picture>
    </section>

    <!-- Преимущества магазина перенесены с главной страницы КР №4. -->
    <section class="home-section">
      <h2>Почему выбирают AEGIS COSPLAY</h2>
      <ul class="home-advantages">
        <li>Детализированные косплей-костюмы</li>
        <li>Разные размеры и варианты образов</li>
        <li>Аксессуары для завершения образа</li>
        <li>Костюмы для фестивалей и фотосессий</li>
      </ul>
    </section>

    <!-- Используем готовый ProductList, чтобы не повторять разметку карточек. -->
    <section id="popular" ref="popularSection" class="home-section home-popular">
      <h2>Популярные костюмы</h2>
      <p v-if="cartMessage" class="home-feedback" aria-live="polite">{{ cartMessage }}</p>
      <p v-if="isLoading" role="status">Загружаем товары...</p>
      <div v-else-if="errorMessage" class="home-feedback" role="alert">
        <p>{{ errorMessage }}</p>
        <button class="vue-button" type="button" @click="loadProducts">Повторить загрузку</button>
      </div>
      <ProductList v-else :products="popularProducts" @add-to-cart="handleAddToCart" />
    </section>

    <!-- Дополнительный блок из прежнего магазина ведёт в полный каталог. -->
    <aside class="home-section home-about">
      <h2>Найди свой идеальный образ</h2>
      <p>В каталоге AEGIS COSPLAY представлены костюмы в разных стилях: фэнтези, мифология, магия и оригинальные авторские образы.</p>
      <RouterLink class="vue-button" to="/catalog">Перейти в каталог</RouterLink>
    </aside>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import ProductList from '../components/ProductList.vue'
import { getProducts } from '../api/productsApi'
import { useCart } from '../composables/useCart'

// ref хранит товары, состояние загрузки и сообщение для пользователя.
const popularProducts = ref([])
const isLoading = ref(true)
const errorMessage = ref('')
const cartMessage = ref('')
const popularSection = ref(null)
const { addToCart } = useCart()
  // Базовый путь к фотографиям опубликованного сайта.
const baseUrl = import.meta.env.BASE_URL

// Прокручиваем страницу к популярным товарам без изменения маршрута Vue Router.
function scrollToPopular() {
  popularSection.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Получаем товары из того же JSON, что и каталог.
async function loadProducts() {
  isLoading.value = true
  errorMessage.value = ''
  try {
    const products = await getProducts()
    // Первые три товара — Афина, Лунная волшебница и Тёмная охотница.
    popularProducts.value = products.filter((product) => [1, 2, 3].includes(Number(product.id)))
  } catch (error) {
    errorMessage.value = error.message || 'Не удалось загрузить товары.'
  } finally {
    isLoading.value = false
  }
}

// ProductList передаёт событие добавления товара в общую корзину.
function handleAddToCart(product) {
  if (!product.isAvailable) return
  addToCart(product)
  cartMessage.value = `«${product.title}» добавлен в корзину.`
}

// Загружаем популярные товары при открытии главной страницы.
onMounted(loadProducts)
</script>

<style scoped>
/* Отступы между разделами главной страницы. */
.home-section {
  display: grid;
  gap: 18px;
  margin-top: 32px;
  min-width: 0;
}
.home-section h2 {
  margin: 0;
  color: var(--aegis-accent, #d2b7ed);
  font-size: clamp(24px, 3vw, 32px);
}
/* Сетка преимуществ меняет число колонок на узких экранах. */
.home-advantages {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.home-advantages li, .home-about, .home-feedback {
  padding: 20px;
  color: var(--aegis-text, #f7f2fa);
  background: var(--aegis-surface, #30283b);
  border: 1px solid var(--aegis-border, #65566e);
  border-radius: 16px;
}
.home-about p, .home-feedback p {
  margin: 0 0 8px;
}
.home-about .vue-button {
  justify-self: start;
}
.home-popular {
  scroll-margin-top: 160px;
}
@media (max-width: 900px) {
  .home-advantages { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 480px) {
  .home-advantages { grid-template-columns: 1fr; }
}
</style>
