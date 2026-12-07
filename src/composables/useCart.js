// Общая корзина для всех страниц приложения.
// Состояние хранится в одном модуле, поэтому каталог, шапка и корзина
// видят одни и те же данные.

import { computed, ref } from 'vue'

const STORAGE_KEY = 'aegis-cosplay-cart'

// Загружаем корзину из localStorage при первом подключении модуля.
function loadSavedCart() {
  try {
    const savedCart = localStorage.getItem(STORAGE_KEY)

    if (!savedCart) {
      return []
    }

    const parsedCart = JSON.parse(savedCart)

    // Проверяем формат сохранённых данных.
    if (!Array.isArray(parsedCart)) {
      return []
    }

    return parsedCart.filter((item) => item && item.id !== undefined)
  } catch (error) {
    console.error('Не удалось прочитать корзину:', error)
    return []
  }
}

// ref делает массив корзины реактивным.
const cartItems = ref(loadSavedCart())

// Сохраняем текущее состояние корзины в браузере.
function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems.value))
  } catch (error) {
    console.error('Не удалось сохранить корзину:', error)
  }
}

// Считаем общее количество единиц товаров.
const cartCount = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
)

// Учитываем скидку, если она указана у товара.
function getFinalPrice(product) {
  const discount = Number(product.discountPercent) || 0
  return Math.round(Number(product.price) * (100 - discount) / 100)
}

// Считаем итоговую стоимость всех товаров в корзине.
const cartTotal = computed(() =>
  cartItems.value.reduce(
    (sum, item) => sum + getFinalPrice(item) * item.quantity,
    0
  )
)

// Добавляем товар или увеличиваем его количество.
function addToCart(product) {
  if (!product || !product.isAvailable) {
    return
  }

  const existingItem = cartItems.value.find((item) => item.id === product.id)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cartItems.value.push({
      id: product.id,
      title: product.title,
      price: product.price,
      discountPercent: product.discountPercent || 0,
      image: product.image || '',
      quantity: 1
    })
  }

  saveCart()
}

// Изменяем количество товара на указанное число.
function changeQuantity(productId, change) {
  const item = cartItems.value.find((product) => product.id === productId)

  if (!item) {
    return
  }

  item.quantity += change

  // Если количество стало нулевым, удаляем товар.
  if (item.quantity <= 0) {
    removeFromCart(productId)
    return
  }

  saveCart()
}

// Удаляем одну позицию из корзины.
function removeFromCart(productId) {
  cartItems.value = cartItems.value.filter((item) => item.id !== productId)
  saveCart()
}

// Полностью очищаем корзину.
function clearCart() {
  cartItems.value = []
  saveCart()
}

// Возвращаем состояние и методы, которые нужны компонентам.
export function useCart() {
  return {
    cartItems,
    cartCount,
    cartTotal,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
    getFinalPrice
  }
}
