<template>
  <!-- Компонент отвечает только за вывод переданного массива товаров. -->
  <section class="vue-products" aria-label="Список косплей-костюмов">
    <!-- v-if проверяет, остались ли товары после поиска и фильтрации. -->
    <div v-if="products.length > 0" class="vue-products__grid">
      <!-- v-for создаёт отдельную карточку для каждого товара; key помогает Vue обновлять список. -->
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @add-to-cart="$emit('add-to-cart', $event)"
      />
    </div>

    <!-- Если подходящих товаров нет, выводим пустое состояние. -->
    <p v-else class="vue-products__empty">
      По выбранным условиям товары не найдены.
    </p>
  </section>
</template>

<script setup>
import ProductCard from './ProductCard.vue'

// Родитель передаёт сюда уже отфильтрованный массив товаров через props.
defineProps({
  products: {
    type: Array,
    required: true
  }
})

// Событие add-to-cart передаётся от ProductCard через ProductList родительской странице.
defineEmits(['add-to-cart'])
</script>

<style scoped>
.vue-products {
  display: grid;
  gap: 16px;
}

.vue-products__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 20px;
}

.vue-products__empty {
  margin: 0;
  padding: 18px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
}
</style>
