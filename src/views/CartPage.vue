<template>
  <!-- По методичке на этом занятии корзина может оставаться заготовкой. -->
  <main class="vue-page">
    <section class="vue-cart">
      <h1>Корзина</h1>
      <p>
        На данном этапе корзина является заготовкой. Полноценная корзина
        с сохранением в localStorage может быть реализована отдельно.
      </p>
      <RouterLink class="vue-link-button" to="/catalog">
        Вернуться в каталог
      </RouterLink>
    </section>
  </main>
</template>

<style scoped>
.vue-page {
  width: min(100% - 32px, 1100px);
  margin: 0 auto;
  padding: 32px 0;
}

.vue-cart {
  display: grid;
  justify-items: start;
  gap: 16px;
  padding: 20px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

.vue-cart h1,
.vue-cart p {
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
</style>
