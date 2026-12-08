<template>
  <!-- Страница товара получает id из адреса /catalog/:productId. -->
  <main class="vue-page">
    <section class="vue-product-page">
      <RouterLink class="vue-back-link" to="/catalog">
        ← Назад в каталог
      </RouterLink>

      <!-- Пока выполняется fetch, показываем состояние загрузки. -->
      <section v-if="isLoading" class="vue-notice">
        Загружаем информацию о товаре...
      </section>

      <!-- Ошибку загрузки можно исправить повторным запросом. -->
      <section v-else-if="errorMessage" class="vue-notice vue-notice--error">
        <h1>Не удалось загрузить товар</h1>
        <p>{{ errorMessage }}</p>
        <button class="vue-link-button" type="button" @click="loadProduct">
          Повторить
        </button>
      </section>

      <!-- Если товар найден, показываем его данные. -->
      <article v-else-if="product" class="vue-product-details">
        <img
          v-if="product.image"
          class="vue-product-details__image"
          :src="product.image"
          :alt="product.title"
        >
        <div v-else class="vue-product-details__placeholder">
          Фото костюма скоро появится
        </div>

        <div class="vue-product-details__content">
          <h1>{{ product.title }}</h1>
          <p>{{ product.description }}</p>
          <p><strong>Категория:</strong> {{ getCategoryTitle(product.category) }}</p>
          <p>
            <strong>Цена:</strong>
            {{ formatPrice(getDiscountedPrice(product)) }}
            <s v-if="product.discountPercent > 0">{{ formatPrice(product.price) }}</s>
          </p>
          <p><strong>Рейтинг:</strong> {{ product.rating ?? 'не указан' }}</p>
          <p>
            <strong>Статус:</strong>
            {{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}
          </p>

          <!-- Характеристики Афины перенесены из product.html контрольной №4. -->
          <!-- v-if не показывает эти размеры и характеристики у других товаров. -->
          <div v-if="Number(product.id) === 1" class="athena-specs">
            <table class="athena-specs__table">
              <caption>Характеристики костюма Афины</caption>
              <thead>
                <tr>
                  <th scope="col">Характеристика</th>
                  <th scope="col">Описание</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">Стиль</th><td>Античная мифология</td></tr>
                <tr><th scope="row">Размеры</th><td>XS–XL</td></tr>
                <tr><th scope="row">Цвет</th><td>Белый / золотой</td></tr>
                <tr><th scope="row">Материал</th><td>Текстиль и декоративные элементы</td></tr>
                <tr><th scope="row">Назначение</th><td>Фестивали и фотосессии</td></tr>
              </tbody>
            </table>
          </div>

          <!-- Добавляем товар в корзину, если он доступен. -->
          <button
            class="vue-link-button"
            type="button"
            :disabled="!product.isAvailable"
            @click="handleAddToCart"
          >
            {{ product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии' }}
          </button>

          <p v-if="cartMessage" class="vue-success" aria-live="polite">
            {{ cartMessage }}
          </p>

          <RouterLink class="vue-secondary-link" to="/order">
            Оставить заявку
          </RouterLink>
        </div>
      </article>

      <!-- Если id не соответствует товару, выводим отдельное сообщение. -->
      <section v-else class="vue-notice">
        <h1>Товар не найден</h1>
        <p>Проверьте адрес страницы или вернитесь в каталог.</p>
        <RouterLink class="vue-link-button" to="/catalog">
          Вернуться в каталог
        </RouterLink>
      </section>
    </section>
  </main>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getProductById } from '../api/productsApi'
import { useCart } from '../composables/useCart'

// useRoute предоставляет параметры текущего адреса.
const route = useRoute()
const product = ref(null)
const isLoading = ref(false)
const errorMessage = ref('')
const cartMessage = ref('')

const { addToCart } = useCart()

// Получаем товар по id через API-слой.
async function loadProduct() {
  isLoading.value = true
  errorMessage.value = ''
  product.value = null
  cartMessage.value = ''

  try {
    product.value = await getProductById(route.params.productId)
  } catch (error) {
    errorMessage.value = error.message || 'Не удалось получить товар.'
  } finally {
    isLoading.value = false
  }
}

// Следим за параметром маршрута, чтобы обновлять товар при переходе между id.
watch(() => route.params.productId, loadProduct, { immediate: true })

function formatPrice(price) {
  return `${Number(price).toLocaleString('ru-RU')} руб.`
}

// Учитываем скидку, если она есть у выбранного товара.
function getDiscountedPrice(item) {
  const discount = Number(item.discountPercent) || 0
  return Math.round(item.price * (100 - discount) / 100)
}

function getCategoryTitle(category) {
  const categoryMap = {
    mythology: 'Мифология',
    fantasy: 'Фэнтези',
    magic: 'Магические образы'
  }
  return categoryMap[category] || category
}

// Обрабатываем добавление товара со страницы подробного описания.
function handleAddToCart() {
  if (!product.value || !product.value.isAvailable) {
    return
  }

  addToCart(product.value)
  cartMessage.value = 'Товар добавлен в корзину.'
}
</script>

<style scoped>
.vue-page {
  width: min(100% - 32px, 1100px);
  margin: 0 auto;
  padding: 32px 0;
}

.vue-product-page {
  display: grid;
  gap: 18px;
}

.vue-back-link,
.vue-secondary-link {
  width: fit-content;
  color: #2563eb;
  text-decoration: none;
}

.vue-product-details {
  display: grid;
  grid-template-columns: minmax(240px, 420px) minmax(0, 1fr);
  gap: 24px;
  padding: 20px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

.vue-product-details__image,
.vue-product-details__placeholder {
  width: 100%;
  min-height: 240px;
  border-radius: 8px;
}

.vue-product-details__image {
  object-fit: cover;
}

.vue-product-details__placeholder {
  display: grid;
  place-items: center;
  padding: 16px;
  background: #f3f4f6;
}

.vue-product-details__content {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 12px;
}

.vue-product-details__content h1,
.vue-product-details__content p {
  margin: 0;
}

.vue-link-button {
  display: inline-flex;
  width: fit-content;
  padding: 11px 15px;
  color: #ffffff;
  background: #2563eb;
  border: 0;
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;
}

.vue-link-button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.vue-notice {
  display: grid;
  justify-items: start;
  gap: 14px;
  padding: 20px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

.vue-notice h1,
.vue-notice p {
  margin: 0;
}

.vue-notice--error {
  border-color: #dc2626;
}

.vue-success {
  padding: 12px;
  color: #b8f5cf;
  background: #243d32;
  border: 1px solid #527d65;
  border-radius: 8px;
}

@media (max-width: 760px) {
  .vue-product-details {
    grid-template-columns: 1fr;
  }
}
/* Таблица использует цвета тёмной темы и не растягивает страницу на телефоне. */
.athena-specs {
  width: 100%;
  min-width: 0;
  overflow-x: auto;
}
.athena-specs__table {
  width: 100%;
  border-collapse: collapse;
  table-layout: auto;
  color: #f7f2fa;
  font-size: 15px;
}
.athena-specs__table caption {
  padding: 8px 0 12px;
  color: #d2b7ed;
  text-align: left;
  font-size: 18px;
  font-weight: 700;
}
.athena-specs__table th,
.athena-specs__table td {
  padding: 10px 12px;
  border: 1px solid #65566e;
  background: #30283b;
  text-align: left;
  overflow-wrap: anywhere;
}
.athena-specs__table thead th {
  background: #48394f;
  color: #f7f2fa;
}
</style>
