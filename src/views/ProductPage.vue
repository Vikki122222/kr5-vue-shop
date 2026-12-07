<template>
  <!-- Страница товара получает id из адреса /catalog/:productId. -->
  <main class="vue-page">
    <section class="vue-product-page">
      <RouterLink class="vue-back-link" to="/catalog">
        ← Назад в каталог
      </RouterLink>

      <!-- Если товар найден, показываем его данные. -->
      <article v-if="product" class="vue-product-details">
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

          <RouterLink class="vue-link-button" to="/order">
            Оставить заявку
          </RouterLink>
        </div>
      </article>

      <!-- Если id не соответствует товару, выводим сообщение. -->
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
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '../data/products'

// useRoute предоставляет параметры текущего URL.
const route = useRoute()

// Ищем товар по числовому параметру productId.
const product = computed(() => {
  const productId = Number(route.params.productId)
  return products.find((item) => item.id === productId) || null
})

function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} руб.`
}

// Учитываем скидку, если она есть у выбранного товара.
function getDiscountedPrice(item) {
  const discount = item.discountPercent || 0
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

.vue-back-link {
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
  border-radius: 8px;
  text-decoration: none;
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

@media (max-width: 760px) {
  .vue-product-details {
    grid-template-columns: 1fr;
  }
}
</style>
