<template>
  <!-- Страница каталога хранит состояние поиска, фильтра и сортировки. -->
  <main class="vue-page">
    <section class="vue-catalog">
      <header class="vue-catalog__header">
        <h1>Каталог костюмов</h1>
        <p>Найдено товаров: <strong>{{ visibleProducts.length }}</strong></p>
        <p>Добавлено товаров: <strong>{{ addedCount }}</strong></p>
      </header>

      <!-- Именованные v-model связывают фильтры с состоянием этой страницы. -->
      <CatalogControls
        v-model:search="searchQuery"
        v-model:category="selectedCategory"
        v-model:sort="sortType"
      />

      <!-- Список получает отфильтрованные товары через props. -->
      <!-- Событие из карточки приходит сюда через ProductList. -->
      <ProductList
        :products="visibleProducts"
        @add-to-cart="handleAddToCart"
      />
    </section>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import CatalogControls from '../components/CatalogControls.vue'
import ProductList from '../components/ProductList.vue'
import { products } from '../data/products'

// Реактивные значения изменяются при вводе поиска и выборе фильтров.
const searchQuery = ref('')
const selectedCategory = ref('all')
const sortType = ref('default')
const addedCount = ref(0)

// computed автоматически пересчитывает список при изменении фильтров.
const visibleProducts = computed(() => {
  // Копируем массив, чтобы не менять исходный порядок products.js.
  let result = [...products]

  // Поиск выполняется по названию товара без учёта регистра.
  const query = searchQuery.value.trim().toLowerCase()
  if (query) {
    result = result.filter((product) =>
      product.title.toLowerCase().includes(query)
    )
  }

  // Оставляем товары только выбранной категории.
  if (selectedCategory.value !== 'all') {
    result = result.filter((product) =>
      product.category === selectedCategory.value
    )
  }

  // Сортируем по цене с учётом скидки.
  if (sortType.value === 'price-asc') {
    result.sort((a, b) => getDiscountedPrice(a) - getDiscountedPrice(b))
  }

  if (sortType.value === 'price-desc') {
    result.sort((a, b) => getDiscountedPrice(b) - getDiscountedPrice(a))
  }

  // Сортируем названия по алфавиту.
  if (sortType.value === 'title-asc') {
    result.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
  }

  return result
})

// Возвращаем цену с учётом скидки из данных товара.
function getDiscountedPrice(product) {
  const discount = product.discountPercent || 0
  return Math.round(product.price * (100 - discount) / 100)
}

// Обработчик получает товар из события ProductCard → ProductList → CatalogPage.
function handleAddToCart(product) {
  // Недоступный товар нельзя добавить в корзину.
  if (!product.isAvailable) return

  // На этом занятии по методичке используется учебный счётчик добавлений.
  addedCount.value += 1
}
</script>

<style scoped>
.vue-page {
  width: min(100% - 32px, 1100px);
  margin: 0 auto;
  padding: 32px 0;
}

.vue-catalog {
  display: grid;
  gap: 24px;
}

.vue-catalog__header {
  display: grid;
  gap: 8px;
}

.vue-catalog__header h1,
.vue-catalog__header p {
  margin: 0;
}
</style>
