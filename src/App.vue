<template>
  <!-- App.vue задаёт общий макет для всех страниц SPA. -->
  <div class="vue-app">
    <!-- Шапка остаётся общей при переходе между маршрутами. -->
    <AppHeader />

    <!-- Vue Router подставляет сюда текущую страницу по адресу браузера. -->
    <RouterView />
  </div>
</template>

<script setup>
// Подключаем общую шапку с навигацией и счётчиком корзины.
import AppHeader from './components/AppHeader.vue'
</script>

<style scoped>
/* Приложение занимает всю высоту окна и использует общую тёмную тему. */
.vue-app {
  min-height: 100vh;
  color: #f7f2fa;
  background: transparent;
}
</style>
