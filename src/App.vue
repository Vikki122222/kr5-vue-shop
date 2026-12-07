<template>
  <!-- App.vue теперь является общим layout для всех страниц. -->
  <div class="vue-app">
    <!-- Шапка остаётся видимой при переходе между страницами. -->
    <AppHeader />

    <!-- RouterView отображает страницу, соответствующую текущему URL. -->
    <RouterView />
  </div>
</template>

<script setup>
// Подключаем общий компонент шапки и навигации.
import AppHeader from './components/AppHeader.vue'
</script>

<style scoped>
/* Общий фон и минимальная высота для всего приложения. */
.vue-app {
  min-height: 100vh;
  color: #1f2937;
  background: #f8fafc;
}
</style>
