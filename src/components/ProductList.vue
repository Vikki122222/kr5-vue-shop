<template>
  <!-- Компонент списка отвечает только за вывод переданного массива товаров. -->
  <section class="vue-products" aria-labelledby="vue-products-title">
    <h2 id="vue-products-title">Каталог костюмов</h2>

    <!-- v-if проверяет, есть ли товары после фильтрации. -->
    <div v-if="products.length > 0" class="vue-products__grid">
      <!-- Передаём событие добавления товара ещё выше. -->
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @add-to-cart="$emit('add-to-cart', $event)"
      />
    </div>

    <!-- Если массив пустой, показываем понятное сообщение. -->
    <p v-else class="vue-products__empty">
      По выбранным условиям товары не найдены.
    </p>
  </section>
</template>

<script setup>
import ProductCard from './ProductCard.vue'

// Массив товаров приходит из CatalogPage через props.
defineProps({
  products: {
    type: Array,
    required: true
  }
})

// ProductList повторно отправляет событие add-to-cart родителю.
defineEmits(['add-to-cart'])
</script>

<style scoped>
.vue-products {
  display: grid;
  gap: 16px;
}

.vue-products h2 {
  margin: 0;
}

.vue-products__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.vue-products__empty {
  margin: 0;
  padding: 18px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 10px;
}
</style>
