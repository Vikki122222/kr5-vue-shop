<template>
  <!-- Карточка получает один товар через props и не меняет его напрямую. -->
  <article
    class="vue-product-card"
    :class="{ 'vue-product-card--unavailable': !product.isAvailable }"
  >
    <!-- Если у товара есть изображение, показываем его. -->
    <img
      v-if="product.image"
      class="vue-product-card__image"
      :src="product.image"
      :alt="product.title"
      loading="lazy"
    >
    <div v-else class="vue-product-card__placeholder">
      Фото костюма скоро появится
    </div>

    <div class="vue-product-card__body">
      <h3 class="vue-product-card__title">
        <!-- Ссылка открывает отдельную страницу выбранного товара. -->
        <RouterLink :to="`/catalog/${product.id}`">
          {{ product.title }}
        </RouterLink>
      </h3>

      <p class="vue-product-card__description">{{ product.description }}</p>

      <!-- Учитываем скидку, если она указана в products.js. -->
      <p class="vue-product-card__price">
        <template v-if="product.discountPercent > 0">
          <strong>{{ formatPrice(getDiscountedPrice(product)) }}</strong>
          <s>{{ formatPrice(product.price) }}</s>
          <span class="vue-product-card__discount">
            −{{ product.discountPercent }}%
          </span>
        </template>
        <template v-else>
          {{ formatPrice(product.price) }}
        </template>
      </p>

      <p class="vue-product-card__meta">
        Категория: {{ getCategoryTitle(product.category) }}
      </p>
      <p class="vue-product-card__meta">
        Рейтинг: {{ product.rating ?? 'не указан' }}
      </p>
      <p class="vue-product-card__status">
        {{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}
      </p>

      <div class="vue-product-card__actions">
        <RouterLink
          class="vue-button vue-button--secondary"
          :to="`/catalog/${product.id}`"
        >
          Подробнее
        </RouterLink>

        <!-- emit отправляет событие с товаром родительскому компоненту. -->
        <button
          class="vue-button"
          type="button"
          :disabled="!product.isAvailable"
          @click="$emit('add-to-cart', product)"
        >
          {{ product.isAvailable ? 'В корзину' : 'Недоступно' }}
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
// Через props родитель передаёт объект товара в карточку.
defineProps({
  product: {
    type: Object,
    required: true
  }
})

// Объявляем событие, которое карточка отправляет вверх.
defineEmits(['add-to-cart'])

// Форматируем цену в рублях с разделителями тысяч.
function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} руб.`
}

// Вычисляем цену после скидки; если скидки нет, discountPercent равен 0.
function getDiscountedPrice(product) {
  const discount = product.discountPercent || 0
  return Math.round(product.price * (100 - discount) / 100)
}

// Переводим технический код категории в понятное название.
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
.vue-product-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

.vue-product-card--unavailable {
  opacity: 0.82;
}

.vue-product-card__image,
.vue-product-card__placeholder {
  width: 100%;
  aspect-ratio: 4 / 3;
}

.vue-product-card__image {
  object-fit: cover;
  background: #e5e7eb;
}

.vue-product-card__placeholder {
  display: grid;
  place-items: center;
  padding: 16px;
  color: #6b7280;
  background: #f3f4f6;
  text-align: center;
}

.vue-product-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: 9px;
  padding: 16px;
}

.vue-product-card__title,
.vue-product-card__description,
.vue-product-card__meta,
.vue-product-card__status,
.vue-product-card__price {
  margin: 0;
}

.vue-product-card__title a {
  color: inherit;
  text-decoration: none;
}

.vue-product-card__title a:hover {
  text-decoration: underline;
}

.vue-product-card__description {
  line-height: 1.5;
}

.vue-product-card__price {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px;
  font-weight: 700;
}

.vue-product-card__discount {
  color: #b91c1c;
}

.vue-product-card__meta {
  color: #6b7280;
  font-size: 14px;
}

.vue-product-card__status {
  font-weight: 600;
}

.vue-product-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: auto;
  padding-top: 8px;
}

.vue-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 13px;
  color: #ffffff;
  font: inherit;
  background: #2563eb;
  border: 1px solid #2563eb;
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;
}

.vue-button--secondary {
  color: #1f2937;
  background: #ffffff;
  border-color: #9ca3af;
}

.vue-button:disabled {
  color: #6b7280;
  background: #e5e7eb;
  border-color: #e5e7eb;
  cursor: not-allowed;
}
</style>
