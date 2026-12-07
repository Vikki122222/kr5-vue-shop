<template>
  <!-- Главная страница магазина. -->
  <main class="vue-page">
    <section class="vue-home">
      <p class="vue-home__eyebrow">AEGIS COSPLAY</p>
      <h1>Каталог косплей-костюмов</h1>
      <p>
        Выберите образ для фестиваля, фотосессии или тематического мероприятия.
        В каталоге представлены костюмы в стиле мифологии, фэнтези и магии.
      </p>

      <!-- Переходы выполняются через Vue Router без перезагрузки. -->
      <div class="vue-home__actions">
        <RouterLink class="vue-link-button" to="/catalog">
          Перейти в каталог
        </RouterLink>
        <RouterLink class="vue-link-button vue-link-button--secondary" to="/order">
          Оставить заявку
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.vue-page {
  width: min(100% - 32px, 1100px);
  margin: 0 auto;
  padding: 32px 0;
}

.vue-home {
  display: grid;
  gap: 18px;
  padding: clamp(22px, 5vw, 44px);
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 14px;
}

.vue-home h1,
.vue-home p {
  margin: 0;
}

.vue-home__eyebrow {
  color: #6b7280;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.12em;
}

.vue-home__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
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

.vue-link-button--secondary {
  color: #1f2937;
  background: #e5e7eb;
}
</style>
