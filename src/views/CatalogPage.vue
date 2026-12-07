<template>
  <!-- Страница каталога хранит поиск, фильтр и сортировку. -->
  <main class="vue-page">
    <section class="vue-catalog">
      <header class="vue-catalog__header">
        <h1>Каталог костюмов</h1>
        <p>Найдено товаров: <strong>{{ visibleProducts.length }}</strong></p>
        <p>В корзине: <strong>{{ cartCount }}</strong></p>
      </header>

      <!-- Именованные v-model связывают фильтры с состоянием страницы. -->
      <CatalogControls
        v-model:search="searchQuery"
        v-model:category="selectedCategory"
        v-model:sort="sortType"
      />

      <!-- Показываем результат добавления товара. -->
      <p v-if="cartMessage" class="vue-message" aria-live="polite">
        {{ cartMessage }}
      </p>

      <!-- Состояние загрузки отображается, пока выполняется fetch. -->
      <p v-if="isLoading" class="vue-state">
        Загружаем каталог товаров...
      </p>

      <!-- Если запрос завершился ошибкой, показываем её и кнопку повтора. -->
      <section v-else-if="errorMessage" class="vue-state vue-state--error">
        <p>{{ errorMessage }}</p>
        <button class="vue-button" type="button" @click="loadProducts">
          Повторить загрузку
        </button>
      </section>

      <!-- Каталог отображается после успешной загрузки JSON. -->
      <ProductList
        v-else
        :products="visibleProducts"
        @add-to-cart="handleAddToCart"
      />
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import CatalogControls from '../components/CatalogControls.vue'
import ProductList from '../components/ProductList.vue'
import { getProducts } from '../api/productsApi'
import { useCart } from '../composables/useCart'

// Данные теперь загружаются из public/products.json через fetch.
const products = ref([])
const isLoading = ref(false)
const errorMessage = ref('')
const cartMessage = ref('')

// Реактивные значения для поиска и элементов управления каталогом.
const searchQuery = ref('')
const selectedCategory = ref('all')
const sortType = ref('default')

// Берём количество и функцию добавления из общей корзины.
const { addToCart, cartCount } = useCart()

// Загружаем список товаров и отдельно обрабатываем ошибку.
async function loadProducts() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    products.value = await getProducts()
  } catch (error) {
    errorMessage.value = error.message || 'Не удалось загрузить каталог.'
  } finally {
    isLoading.value = false
  }
}

// computed пересчитывает каталог при изменении данных или фильтров.
const visibleProducts = computed(() => {
  let result = [...products.value]

  // Ищем по названию товара без учёта регистра.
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

// Возвращаем цену с учётом скидки.
function getDiscountedPrice(product) {
  const discount = Number(product.discountPercent) || 0
  return Math.round(product.price * (100 - discount) / 100)
}

// Добавляем выбранный товар в общую корзину.
function handleAddToCart(product) {
  if (!product.isAvailable) {
    return
  }

  addToCart(product)
  cartMessage.value = `«${product.title}» добавлен в корзину.`
}

// Загружаем данные, когда страница каталога открывается.
onMounted(loadProducts)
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

.vue-state,
.vue-message {
  margin: 0;
  padding: 16px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 10px;
}

.vue-state--error {
  display: grid;
  justify-items: start;
  gap: 12px;
  border-color: #dc2626;
}

.vue-message {
  border-color: #16a34a;
}

.vue-button {
  padding: 10px 14px;
  color: #ffffff;
  font: inherit;
  background: #2563eb;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
}
</style>
