// Этот файл отвечает за получение товаров из JSON-файла.
// Позже адрес JSON можно будет заменить на адрес настоящего backend API.

const PRODUCTS_URL = '/products.json'

// Загружаем весь список товаров.
export async function getProducts() {
  const response = await fetch(PRODUCTS_URL)

  // Если сервер вернул ошибку, сообщаем об этом вызывающему компоненту.
  if (!response.ok) {
    throw new Error(`Не удалось загрузить товары. Код ответа: ${response.status}`)
  }

  const products = await response.json()

  // Проверяем, что в JSON действительно находится массив.
  if (!Array.isArray(products)) {
    throw new Error('Файл products.json должен содержать массив товаров.')
  }

  return products
}

// Получаем один товар по его id.
export async function getProductById(productId) {
  const products = await getProducts()

  return products.find((product) => String(product.id) === String(productId)) || null
}
