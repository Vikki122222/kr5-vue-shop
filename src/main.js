// Подключаем общие стили, включая стили из предыдущей практической работы.
import './assets/main.css'

// Импортируем функцию создания Vue-приложения.
import { createApp } from 'vue'

// Импортируем главный компонент приложения и настроенный маршрутизатор.
import App from './App.vue'
import router from './router'

// Создаём приложение, подключаем Vue Router и монтируем его в #app.
createApp(App)
  .use(router)
  .mount('#app')
