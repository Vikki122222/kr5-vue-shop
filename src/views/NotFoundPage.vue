<template>
  <!-- Эта страница показывается для любого неизвестного URL. -->
  <main class="vue-page">
    <section class="vue-not-found">
      <h1>Страница не найдена</h1>
      <p>
        Возможно, адрес был введён неправильно или такой страницы не существует.
      </p>
      <RouterLink class="vue-link-button" to="/">
        Вернуться на главную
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

.vue-not-found {
  display: grid;
  justify-items: start;
  gap: 16px;
  padding: 20px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

.vue-not-found h1,
.vue-not-found p {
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
