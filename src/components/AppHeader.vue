<template>
  <!-- Общая шапка отображается на всех страницах приложения. -->
  <header class="vue-header">
    <div class="vue-header__inner">
      <!-- Логотип ведёт на главную страницу. -->
      <RouterLink class="vue-header__brand" to="/">
        AEGIS COSPLAY
      </RouterLink>

      <!-- RouterLink меняет адрес без полной перезагрузки страницы. -->
      <nav class="vue-nav" aria-label="Основная навигация">
        <RouterLink class="vue-nav__link" to="/">Главная</RouterLink>
        <RouterLink class="vue-nav__link" to="/catalog">Каталог</RouterLink>
        <RouterLink class="vue-nav__link" to="/order">Заявка</RouterLink>
        <RouterLink class="vue-nav__link" to="/cart">Корзина</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* Собственные классы vue-... не конфликтуют со старыми стилями КР №4. */
.vue-header {
  padding: 22px 16px;
  color: #ffffff;
  background: #111827;
}

.vue-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  width: min(100%, 1100px);
  margin: 0 auto;
}

.vue-header__brand {
  color: #ffffff;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-decoration: none;
}

.vue-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
}

.vue-nav__link {
  color: #d1d5db;
  text-decoration: none;
}

.vue-nav__link:hover,
.vue-nav__link:focus-visible,
.vue-nav__link.router-link-active {
  color: #ffffff;
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (max-width: 700px) {
  .vue-header__inner {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
