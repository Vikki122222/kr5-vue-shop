<template>
  <!-- Форма управления каталогом: поиск, категория и сортировка. -->
  <form class="vue-controls" @submit.prevent>
    <!-- Вложенный SearchInput использует обычный v-model. -->
    <SearchInput
      v-model="searchModel"
      input-id="catalog-search"
      label="Поиск товара"
      placeholder="Введите название костюма"
    />

    <div class="vue-controls__group">
      <label for="category-filter">Категория</label>
      <select
        id="category-filter"
        v-model="categoryModel"
        class="vue-controls__select"
      >
        <!-- Значения option соответствуют category в products.js. -->
        <option value="all">Все категории</option>
        <option value="mythology">Мифология</option>
        <option value="fantasy">Фэнтези</option>
        <option value="magic">Магические образы</option>
      </select>
    </div>

    <div class="vue-controls__group">
      <label for="sort-select">Сортировка</label>
      <select
        id="sort-select"
        v-model="sortModel"
        class="vue-controls__select"
      >
        <option value="default">По умолчанию</option>
        <option value="price-asc">Сначала дешевле</option>
        <option value="price-desc">Сначала дороже</option>
        <option value="title-asc">По названию А–Я</option>
      </select>
    </div>
  </form>
</template>

<script setup>
import SearchInput from './SearchInput.vue'

// Именованные модели связывают три фильтра со state страницы CatalogPage.
const searchModel = defineModel('search', {
  type: String,
  default: ''
})

const categoryModel = defineModel('category', {
  type: String,
  default: 'all'
})

const sortModel = defineModel('sort', {
  type: String,
  default: 'default'
})
</script>

<style scoped>
.vue-controls {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  padding: 18px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

.vue-controls__group {
  display: grid;
  gap: 7px;
}

.vue-controls__select {
  width: 100%;
  padding: 11px 12px;
  font: inherit;
  border: 1px solid #9ca3af;
  border-radius: 8px;
  background: #ffffff;
}

@media (max-width: 760px) {
  .vue-controls {
    grid-template-columns: 1fr;
  }
}
</style>
