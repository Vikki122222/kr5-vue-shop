// Подключаем общие стили проекта.
import './assets/main.css'

// Импортируем функцию создания Vue-приложения.
import { createApp } from 'vue'

// Подключаем главный компонент магазина.
import App from './App.vue'

// Создаём приложение и показываем его внутри элемента #app.
createApp(App).mount('#app')
