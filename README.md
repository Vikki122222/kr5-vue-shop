# AEGIS COSPLAY — контрольная работа №5

**Технологии:** Vue 3, Vite, JavaScript, HTML и CSS.

## О проекте

SPA-версия учебного интернет-магазина косплей-костюмов AEGIS COSPLAY.
Проект продолжает ту же предметную область, что и контрольная работа №4.

## Практическое занятие №25

- создан проект Vue 3 + Vite;
- товары вынесены в `src/data/products.js`;
- каталог реализован в `src/App.vue`;
- используются `ref` и `computed`;
- используются директивы `v-model`, `v-if`, `v-else`, `v-for`, `:key`, `:class`, `:src`, `@click` и `:disabled`;
- реализованы поиск, фильтрация и сортировка;
- реализовано сообщение, если товары не найдены;
- добавлен учебный счётчик добавленных товаров;
- сохранены стили и изображения из контрольной работы №4.

## Практическое занятие №26

Тема: «Vue: компоненты, свойства, v-model, маршрутизация».

Выполнено:

- установлен `vue-router@4`;
- проект разделён на компоненты и страницы;
- созданы компоненты `AppHeader`, `SearchInput`, `CatalogControls`, `ProductCard`, `ProductList`;
- созданы страницы `HomePage`, `CatalogPage`, `ProductPage`, `OrderPage`, `CartPage`, `NotFoundPage`;
- настроены маршруты `/`, `/catalog`, `/catalog/:productId`, `/order`, `/cart`, `/:pathMatch(.*)*`;
- используются `RouterLink` и `RouterView`;
- данные передаются в дочерние компоненты через `props`;
- события передаются вверх через `emit`;
- используется компонентный `v-model`;
- страница товара получает `productId` из маршрута;
- реализована обработка несуществующего товара и неизвестного маршрута;
- форма заявки использует `v-model` и проверку полей.

## Структура проекта

```text
src/
├── assets/
│   ├── main.css
│   ├── style.css
│   ├── responsive.css
│   └── pr17.css
├── components/
│   ├── AppHeader.vue
│   ├── CatalogControls.vue
│   ├── ProductCard.vue
│   ├── ProductList.vue
│   └── SearchInput.vue
├── data/
│   └── products.js
├── router/
│   └── index.js
├── views/
│   ├── CartPage.vue
│   ├── CatalogPage.vue
│   ├── HomePage.vue
│   ├── NotFoundPage.vue
│   ├── OrderPage.vue
│   └── ProductPage.vue
├── App.vue
└── main.js

public/
└── images/
```

## Маршруты приложения

| Маршрут | Страница | Назначение |
|---|---|---|
| `/` | `HomePage` | Главная страница |
| `/catalog` | `CatalogPage` | Каталог товаров |
| `/catalog/:productId` | `ProductPage` | Страница товара |
| `/order` | `OrderPage` | Форма заявки |
| `/cart` | `CartPage` | Заготовка корзины |
| `/:pathMatch(.*)*` | `NotFoundPage` | Страница 404 |

## Запуск проекта

```bash
npm install
npm run dev
```

## Проверка практической работы №26

- открыть `/`;
- перейти в `/catalog`;
- проверить поиск, фильтр и сортировку;
- открыть `/catalog/1`;
- проверить `/catalog/999`;
- открыть `/order` и проверить ошибки формы;
- открыть `/cart`;
- открыть несуществующий маршрут, например `/unknown-page`;
- проверить отсутствие ошибок в Console.

## Важно

На практике №26 корзина остаётся заготовкой, а кнопка добавления товара увеличивает учебный счётчик. Форма заявки проверяет введённые данные и выводит их в консоль; backend API на этом этапе не подключается.
