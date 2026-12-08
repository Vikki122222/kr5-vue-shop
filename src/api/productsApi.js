// Адрес JSON-файла с учётом пути сайта на GitHub Pages.
const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`

// Загружаем список товаров.
export async function getProducts() {
  const response = await fetch(PRODUCTS_URL)

  // Проверяем успешность загрузки.
  if (!response.ok) {
    throw new Error('Не удалось загрузить товары.')
  }

  const products = await response.json()

  // Проверяем формат полученных данных.
  if (!Array.isArray(products)) {
    throw new Error('Некорректный формат данных.')
  }

  // Исправляем пути к фотографиям товаров.
  return products.map((product) => ({
    ...product,
    image: product.image?.startsWith('/images/')
      ? `${import.meta.env.BASE_URL}${product.image.slice(1)}`
      : product.image
  }))
}

// Находим товар по его идентификатору.
export async function getProductById(productId) {
  const products = await getProducts()

  return products.find(
    (product) => String(product.id) === String(productId)
  ) || null
}
