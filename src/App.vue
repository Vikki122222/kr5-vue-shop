<template>
  <div class="app">
    <!-- Шапка магазина и основное меню -->
    <header class="site-header">
      <div class="site-header__inner">
        <a class="site-header__logo" href="#top">AEGIS COSPLAY</a>

        <nav class="site-nav" aria-label="Основная навигация">
          <ul class="site-nav__list">
            <li class="site-nav__item">
              <a class="site-nav__link" href="#top">Главная</a>
            </li>
            <li class="site-nav__item">
              <a
                class="site-nav__link site-nav__link--active"
                href="#catalog"
                aria-current="page"
              >
                Каталог
              </a>
            </li>
            <li class="site-nav__item">
              <a class="site-nav__link" href="#about">О магазине</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <main id="main" tabindex="-1">
      <!-- Хлебные крошки показывают, где находится пользователь -->
      <nav class="breadcrumbs" aria-label="Хлебные крошки">
        <a class="breadcrumbs__link" href="#top">Главная</a>
        <span class="breadcrumbs__current">Каталог</span>
      </nav>

      <!-- Краткое описание магазина -->
      <section class="section" id="about">
        <h1 class="section__title">Каталог косплей-костюмов</h1>
        <p>
          Выберите образ для фестиваля, фотосессии или тематического мероприятия.
          В каталоге представлены костюмы в стиле фэнтези, мифологии и магии.
        </p>
      </section>

      <section class="catalog-layout" id="catalog">
        <!-- Блок поиска, фильтра и сортировки -->
        <aside class="catalog-filters">
          <h2>Фильтры</h2>

          <section class="catalog-controls" aria-label="Управление каталогом">
            <div class="catalog-controls__group">
              <label for="catalog-search">Поиск товара</label>
              <!-- v-model связывает поле ввода с переменной searchQuery -->
              <input
                id="catalog-search"
                v-model="searchQuery"
                class="catalog-controls__input"
                type="search"
                placeholder="Введите название товара"
                autocomplete="off"
              >
            </div>

            <div class="catalog-controls__group">
              <label for="category-filter">Категория</label>
              <!-- Выбранная категория хранится в selectedCategory -->
              <select
                id="category-filter"
                v-model="selectedCategory"
                class="catalog-controls__select"
              >
                <option value="all">Все категории</option>
                <option value="mythology">Мифология</option>
                <option value="fantasy">Фэнтези</option>
                <option value="magic">Магические образы</option>
              </select>
            </div>

            <div class="catalog-controls__group">
              <label for="sort-select">Сортировка</label>
              <!-- В sortType хранится выбранный способ сортировки -->
              <select
                id="sort-select"
                v-model="sortType"
                class="catalog-controls__select"
              >
                <option value="default">По умолчанию</option>
                <option value="price-asc">Сначала дешевле</option>
                <option value="price-desc">Сначала дороже</option>
                <option value="title-asc">По названию А-Я</option>
              </select>
            </div>
          </section>
        </aside>

        <!-- Список товаров -->
        <section class="catalog-layout__products">
          <h2 class="section__title">Все костюмы</h2>

          <!-- Показываем, сколько товаров подходит под выбранные условия -->
          <p class="catalog-count" aria-live="polite">
            Найдено товаров: {{ visibleProducts.length }}
          </p>

          <!-- Счётчик добавлений и сообщение о последнем действии -->
          <p class="catalog-cart-message" aria-live="polite">
            Добавлено товаров: {{ addedCount }}
            <span v-if="cartMessage"> — {{ cartMessage }}</span>
          </p>

          <!-- v-if показывает сообщение, если список пустой -->
          <p v-if="visibleProducts.length === 0" class="catalog-empty">
            По выбранным условиям товары не найдены.
          </p>

          <!-- v-else показывает карточки, если товары найдены -->
          <div v-else class="products-grid">
            <!-- v-for перебирает массив товаров, :key задаёт уникальный ключ -->
            <article
              v-for="product in visibleProducts"
              :key="product.id"
              class="product-card"
              :class="{ 'product-card--featured': product.id === 1 }"
            >
              <!-- Фотография выводится только если она указана в данных -->
              <div v-if="product.image" class="product-card__image-link">
                <img
                  class="product-card__image"
                  :class="{ 'product-card__image--moon': product.id === 2 }"
                  :src="product.image"
                  :alt="product.title"
                  loading="lazy"
                >
              </div>

              <!-- Если фото нет, показываем обычный текст -->
              <div v-else class="product-card__image-placeholder">
                Фото костюма скоро появится
              </div>

              <h3 class="product-card__title">{{ product.title }}</h3>
              <p class="product-card__description">{{ product.description }}</p>

              <!-- Для товара со скидкой показываем старую и новую цену -->
              <p
                v-if="product.discountPercent > 0"
                class="product-card__price product-card__price--sale"
              >
                <span class="product-card__price-current">
                  {{ formatPrice(getDiscountedPrice(product)) }}
                </span>
                <s class="product-card__price-old">
                  {{ formatPrice(product.price) }}
                </s>
                <span class="product-card__discount-badge">
                  −{{ product.discountPercent }}%
                </span>
              </p>

              <!-- Для товара без скидки показываем обычную цену -->
              <p v-else class="product-card__price">
                Цена: {{ formatPrice(product.price) }}
              </p>

              <p class="product-card__status">
                {{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}
              </p>

              <!-- @click запускает функцию добавления товара -->
              <!-- :disabled запрещает добавлять товар, которого нет в наличии -->
              <button
                class="button button--primary product-card__button"
                type="button"
                :disabled="!product.isAvailable"
                @click="handleAddToCart(product)"
              >
                {{ product.isAvailable ? 'В корзину' : 'Недоступно' }}
              </button>
            </article>
          </div>
        </section>
      </section>
    </main>

    <!-- Подвал сайта -->
    <footer class="site-footer">
      <p class="site-footer__text">
        &copy; 2026 AEGIS COSPLAY. Все права защищены.
      </p>
      <p class="site-footer__text">
        Учебный проект по дисциплине «Фронтенд и бэкенд разработка».
      </p>
    </footer>
  </div>
</template>

<script setup>
// ref нужен для значений, которые меняются при действиях пользователя.
// computed автоматически пересчитывает список, когда меняются фильтры.
import { computed, ref } from 'vue'

// Импортируем товары из отдельного файла.
import { products } from './data/products'

// Состояние поиска, категории, сортировки и счётчика.
const searchQuery = ref('')
const selectedCategory = ref('all')
const sortType = ref('default')
const addedCount = ref(0)
const cartMessage = ref('')

// computed создаёт список товаров с учётом поиска, фильтра и сортировки.
const visibleProducts = computed(() => {
  // Копируем исходный массив, чтобы не менять порядок товаров в файле данных.
  let result = [...products]

  // Убираем лишние пробелы и переводим запрос в нижний регистр.
  const query = searchQuery.value.trim().toLowerCase()

  // Оставляем товары, в названии которых есть введённый текст.
  if (query) {
    result = result.filter((product) =>
      product.title.toLowerCase().includes(query)
    )
  }

  // Если выбрана конкретная категория, оставляем только её товары.
  if (selectedCategory.value !== 'all') {
    result = result.filter(
      (product) => product.category === selectedCategory.value
    )
  }

  // Сортировка от меньшей цены к большей.
  if (sortType.value === 'price-asc') {
    result.sort(
      (a, b) => getDiscountedPrice(a) - getDiscountedPrice(b)
    )
  }

  // Сортировка от большей цены к меньшей.
  if (sortType.value === 'price-desc') {
    result.sort(
      (a, b) => getDiscountedPrice(b) - getDiscountedPrice(a)
    )
  }

  // Сортировка названий по алфавиту.
  if (sortType.value === 'title-asc') {
    result.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
  }

  return result
})

// Считаем цену с учётом скидки.
function getDiscountedPrice(product) {
  return Math.round(
    product.price * (100 - product.discountPercent) / 100
  )
}

// Добавляем разделители тысяч и подпись валюты.
function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} руб.`
}

// Обрабатываем нажатие кнопки «В корзину».
// Пока это учебный счётчик; полноценную корзину сделаем позже.
function handleAddToCart(product) {
  if (!product.isAvailable) {
    return
  }

  addedCount.value += 1
  cartMessage.value = `${product.title} добавлен в корзину.`
}
</script>
