// Общая корзина для всех страниц приложения.
// Состояние хранится в одном модуле, поэтому каталог, шапка и корзина
// используют один и тот же реактивный массив.

import { computed, ref } from 'vue'

const STORAGE_KEY = 'aegis-cosplay-cart'

// Читаем сохранённые товары при первом подключении корзины.
function loadSavedCart() {
  try {
    const savedCart = localStorage.getItem(STORAGE_KEY)

    if (!savedCart) {
      return []
    }

    const parsedCart = JSON.parse(savedCart)

    // Проверяем, что в localStorage находится массив.
    if (!Array.isArray(parsedCart)) {
      return []
    }

    // Исправляем некорректное количество и числовые поля, если данные устарели.
    return parsedCart
      .filter((item) => item && item.id !== undefined)
      .map((item) => ({
        ...item,
        price: Number.isFinite(Number(item.price)) ? Number(item.price) : 0,
        discountPercent: Number.isFinite(Number(item.discountPercent))
          ? Number(item.discountPercent)
          : 0,
        quantity: Math.max(1, Math.floor(Number(item.quantity) || 1))
      }))
  } catch (error) {
    // Если данные повреждены или хранилище недоступно, начинаем с пустой корзины.
    console.error('Не удалось прочитать корзину:', error)
    return []
  }
}

// ref делает массив корзины реактивным для всех компонентов.
const cartItems = ref(loadSavedCart())

// Сохраняем текущее состояние корзины в localStorage.
function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems.value))
  } catch (error) {
    console.error('Не удалось сохранить корзину:', error)
  }
}

// computed автоматически считает общее количество единиц товаров.
const cartCount = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
)

// Рассчитываем стоимость одной единицы товара с учётом скидки.
function getFinalPrice(product) {
  const price = Number(product?.price)
  const discount = Math.min(100, Math.max(0, Number(product?.discountPercent) || 0))

  if (!Number.isFinite(price)) {
    return 0
  }

  return Math.round(price * (100 - discount) / 100)
}

// computed пересчитывает общую стоимость при изменении состава или количества корзины.
const cartTotal = computed(() =>
  cartItems.value.reduce(
    (sum, item) => sum + getFinalPrice(item) * item.quantity,
    0
  )
)

// Добавляем доступный товар или увеличиваем количество уже добавленного.
function addToCart(product) {
  if (!product || !product.isAvailable) {
    return
  }

  const existingItem = cartItems.value.find(
    (item) => String(item.id) === String(product.id)
  )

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

// Увеличиваем или уменьшаем количество выбранной позиции.
function changeQuantity(productId, change) {
  const item = cartItems.value.find(
    (product) => String(product.id) === String(productId)
  )

  if (!item) {
    return
  }

  item.quantity += change

  // Если количество стало нулевым, удаляем позицию из корзины.
  if (item.quantity <= 0) {
    removeFromCart(productId)
    return
  }

  saveCart()
}

// Удаляем одну позицию по её id.
function removeFromCart(productId) {
  cartItems.value = cartItems.value.filter(
    (item) => String(item.id) !== String(productId)
  )
  saveCart()
}

// Полностью очищаем корзину и обновляем localStorage.
function clearCart() {
  cartItems.value = []
  saveCart()
}

// Возвращаем состояние и методы, которые используют страницы и компоненты.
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
