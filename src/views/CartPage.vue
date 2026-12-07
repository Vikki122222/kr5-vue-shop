<template>
  <!-- Страница показывает полную корзину и её итоговую стоимость. -->
  <main class="vue-page">
    <section class="vue-cart">
      <header class="vue-cart__header">
        <h1>Корзина</h1>
        <p>Товаров в корзине: {{ cartCount }}</p>
      </header>

      <!-- Если корзина пуста, предлагаем вернуться в каталог. -->
      <section v-if="cartItems.length === 0" class="vue-cart__empty">
        <p>Ваша корзина пока пуста.</p>
        <RouterLink class="vue-button" to="/catalog">
          Перейти в каталог
        </RouterLink>
      </section>

      <!-- Выводим каждую позицию корзины. -->
      <template v-else>
        <article
          v-for="item in cartItems"
          :key="item.id"
          class="vue-cart-item"
        >
          <img
            v-if="item.image"
            class="vue-cart-item__image"
            :src="item.image"
            :alt="item.title"
          >
          <div v-else class="vue-cart-item__placeholder">
            Нет изображения
          </div>

          <div class="vue-cart-item__info">
            <h2>{{ item.title }}</h2>
            <p>Цена за единицу: {{ formatPrice(getFinalPrice(item)) }}</p>
            <p>Сумма: <strong>{{ formatPrice(getFinalPrice(item) * item.quantity) }}</strong></p>
          </div>

          <div class="vue-cart-item__controls">
            <div class="vue-quantity">
              <button
                type="button"
                aria-label="Уменьшить количество"
                @click="changeQuantity(item.id, -1)"
              >
                −
              </button>
              <span>{{ item.quantity }}</span>
              <button
                type="button"
                aria-label="Увеличить количество"
                @click="changeQuantity(item.id, 1)"
              >
                +
              </button>
            </div>

            <button
              class="vue-remove-button"
              type="button"
              @click="removeFromCart(item.id)"
            >
              Удалить
            </button>
          </div>
        </article>

        <footer class="vue-cart__footer">
          <p class="vue-cart__total">
            Итого: <strong>{{ formatPrice(cartTotal) }}</strong>
          </p>

          <div class="vue-cart__actions">
            <button
              class="vue-button vue-button--secondary"
              type="button"
              @click="clearCart"
            >
              Очистить корзину
            </button>
            <RouterLink class="vue-button" to="/order">
              Оформить заявку
            </RouterLink>
          </div>
        </footer>
      </template>
    </section>
  </main>
</template>

<script setup>
// Все страницы используют одну общую корзину.
import { useCart } from '../composables/useCart'

const {
  cartItems,
  cartCount,
  cartTotal,
  changeQuantity,
  removeFromCart,
  clearCart,
  getFinalPrice
} = useCart()

// Форматируем суммы в рублях.
function formatPrice(price) {
  return `${Number(price).toLocaleString('ru-RU')} руб.`
}
</script>

<style scoped>
.vue-page {
  width: min(100% - 32px, 1100px);
  margin: 0 auto;
  padding: 32px 0;
}

.vue-cart {
  display: grid;
  gap: 20px;
}

.vue-cart__header h1,
.vue-cart__header p {
  margin: 0;
}

.vue-cart__header {
  display: grid;
  gap: 6px;
}

.vue-cart__empty {
  display: grid;
  justify-items: start;
  gap: 16px;
  padding: 22px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

.vue-cart-item {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
  padding: 16px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

.vue-cart-item__image,
.vue-cart-item__placeholder {
  width: 110px;
  height: 100px;
  border-radius: 8px;
}

.vue-cart-item__image {
  object-fit: cover;
}

.vue-cart-item__placeholder {
  display: grid;
  place-items: center;
  padding: 8px;
  background: #f3f4f6;
  text-align: center;
  font-size: 12px;
}

.vue-cart-item__info h2,
.vue-cart-item__info p {
  margin: 0;
}

.vue-cart-item__info {
  display: grid;
  gap: 6px;
}

.vue-cart-item__controls {
  display: grid;
  justify-items: end;
  gap: 10px;
}

.vue-quantity {
  display: flex;
  align-items: center;
  gap: 12px;
}

.vue-quantity button {
  width: 32px;
  height: 32px;
  font: inherit;
  border: 1px solid #9ca3af;
  border-radius: 6px;
  background: #ffffff;
  cursor: pointer;
}

.vue-remove-button {
  color: #b91c1c;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.vue-cart__footer {
  display: grid;
  justify-items: end;
  gap: 14px;
  padding: 18px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
}

.vue-cart__total {
  margin: 0;
  font-size: 20px;
}

.vue-cart__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.vue-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 15px;
  color: #ffffff;
  font: inherit;
  background: #2563eb;
  border: 0;
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;
}

.vue-button--secondary {
  color: #1f2937;
  background: #e5e7eb;
}

@media (max-width: 700px) {
  .vue-cart-item {
    grid-template-columns: 80px minmax(0, 1fr);
  }

  .vue-cart-item__image,
  .vue-cart-item__placeholder {
    width: 80px;
    height: 80px;
  }

  .vue-cart-item__controls {
    grid-column: 1 / -1;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .vue-cart__footer {
    justify-items: stretch;
  }

  .vue-cart__actions {
    flex-direction: column;
  }
}
</style>
