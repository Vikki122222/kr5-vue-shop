<template>
  <!-- Страница каталога хранит состояние поиска, фильтрации и сортировки. -->
  <main class="vue-page">
    <section class="vue-catalog">
      <!-- Вступительный блок каталога в стиле AEGIS COSPLAY из КР №4. -->
      <header class="vue-catalog__intro">
        <h1>Каталог косплей-костюмов</h1>
        <p>
          Выберите образ для фестиваля, фотосессии или тематического мероприятия.
          В каталоге представлены костюмы в стиле мифологии, фэнтези и магии.
        </p>
      </header>

      <div class="vue-catalog__layout">
        <!-- Фильтры вынесены в отдельную боковую панель. -->
        <aside class="vue-catalog__sidebar" aria-label="Фильтры каталога">
          <h2>Фильтры</h2>

          <!-- Именованные v-model передают значения фильтров в CatalogControls. -->
          <CatalogControls
            v-model:search="searchQuery"
            v-model:category="selectedCategory"
            v-model:sort="sortType"
          />
        </aside>

        <!-- Справа отображаются счётчики, сообщения и карточки товаров. -->
        <section class="vue-catalog__results">
          <header class="vue-catalog__results-header">
            <h2>Все костюмы</h2>
            <p>Найдено товаров: <strong>{{ visibleProducts.length }}</strong></p>
            <p>Добавлено товаров: <strong>{{ cartCount }}</strong></p>
          </header>

          <!-- Сообщаем пользователю, что товар добавлен в корзину. -->
          <p v-if="cartMessage" class="vue-message" aria-live="polite">
            {{ cartMessage }}
          </p>

          <!-- v-if показывает состояние загрузки, пока выполняется fetch. -->
          <p v-if="isLoading" class="vue-state">
            Загружаем каталог товаров...
          </p>

          <!-- При ошибке загрузки пользователь может повторить запрос. -->
          <section v-else-if="errorMessage" class="vue-state vue-state--error">
            <p>{{ errorMessage }}</p>
            <button class="vue-button" type="button" @click="loadProducts">
              Повторить загрузку
            </button>
          </section>

          <!-- После загрузки передаём отфильтрованный массив в компонент списка. -->
          <ProductList
            v-else
            :products="visibleProducts"
            @add-to-cart="handleAddToCart"
          />
        </section>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import CatalogControls from '../components/CatalogControls.vue'
import ProductList from '../components/ProductList.vue'
import { getProducts } from '../api/productsApi'
import { useCart } from '../composables/useCart'

// Список товаров загружается из public/products.json через API-слой.
const products = ref([])
const isLoading = ref(true)
const errorMessage = ref('')
const cartMessage = ref('')

// ref хранит значения, которыми управляют поля поиска, категории и сортировки.
const searchQuery = ref('')
const selectedCategory = ref('all')
const sortType = ref('default')

// Используем общее состояние корзины на странице каталога.
const { addToCart, cartCount } = useCart()

// Получаем товары. Ошибка запроса сохраняется отдельно и показывается на странице.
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

// computed автоматически пересчитывает список при изменении товаров или фильтров.
const visibleProducts = computed(() => {
  let result = [...products.value]

  // Поиск сравнивает название без учёта регистра и лишних пробелов.
  const query = searchQuery.value.trim().toLowerCase()
  if (query) {
    result = result.filter((product) =>
      product.title.toLowerCase().includes(query)
    )
  }

  // Фильтр оставляет товары только выбранной категории.
  if (selectedCategory.value !== 'all') {
    result = result.filter((product) =>
      product.category === selectedCategory.value
    )
  }

  // Сортировка по цене использует цену уже с учётом скидки.
  if (sortType.value === 'price-asc') {
    result.sort((a, b) => getDiscountedPrice(a) - getDiscountedPrice(b))
  }

  if (sortType.value === 'price-desc') {
    result.sort((a, b) => getDiscountedPrice(b) - getDiscountedPrice(a))
  }

  // Отдельный вариант сортировки располагает названия по алфавиту.
  if (sortType.value === 'title-asc') {
    result.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
  }

  return result
})

// Возвращаем цену товара с учётом процента скидки.
function getDiscountedPrice(product) {
  const discount = Number(product.discountPercent) || 0
  return Math.round(product.price * (100 - discount) / 100)
}

// Добавляем товар в корзину и показываем короткое сообщение.
function handleAddToCart(product) {
  if (!product || !product.isAvailable) {
    return
  }

  addToCart(product)
  cartMessage.value = `«${product.title}» добавлен в корзину.`
}

// Загружаем данные один раз при открытии страницы каталога.
onMounted(loadProducts)
</script>
