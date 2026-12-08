// Данные товаров магазина AEGIS COSPLAY.
// Этот учебный набор используется как исходный пример из практики №25.
// В итоговой SPA-версии страницы получают актуальный список из public/products.json через productsApi.js.

export const products = [
  {
    id: 1,
    title: 'Костюм Афины',
    category: 'mythology',
    price: 12900,
    discountPercent: 10,
    rating: null,
    isAvailable: true,
    image: '/images/athena-640.jpg',
    description: 'Образ богини мудрости в античном стиле с декоративной бронёй и золотыми элементами.'
  },
  {
    id: 2,
    title: 'Лунная волшебница',
    category: 'magic',
    price: 9500,
    discountPercent: 0,
    rating: null,
    isAvailable: false,
    image: '/images/moon-sorceress.jpg',
    description: 'Фэнтезийный костюм в светлых оттенках с декоративными элементами и аксессуарами.'
  },
  {
    id: 3,
    title: 'Тёмная охотница',
    category: 'fantasy',
    price: 11400,
    discountPercent: 0,
    rating: null,
    isAvailable: false,
    image: '/images/dark-huntress.jpg',
    description: 'Детализированный образ в тёмном фэнтезийном стиле для фестивалей и тематических фотосессий.'
  },
  {
    id: 4,
    title: 'Лесная эльфийка',
    category: 'fantasy',
    price: 10900,
    discountPercent: 0,
    rating: null,
    isAvailable: false,
    image: '',
    description: 'Лёгкий фэнтезийный образ в природных оттенках с декоративными элементами.'
  },
  {
    id: 5,
    title: 'Воительница Севера',
    category: 'fantasy',
    price: 13500,
    discountPercent: 0,
    rating: null,
    isAvailable: false,
    image: '',
    description: 'Образ северной воительницы с декоративной бронёй и элементами фэнтези.'
  },
  {
    id: 6,
    title: 'Академия магии',
    category: 'magic',
    price: 8900,
    discountPercent: 0,
    rating: null,
    isAvailable: false,
    image: '',
    description: 'Костюм ученицы магической академии для фестивалей, фотосессий и тематических мероприятий.'
  },
  {
    id: 7,
    title: 'Костюм Артемиды',
    category: 'mythology',
    price: 11900,
    discountPercent: 0,
    rating: null,
    isAvailable: true,
    image: '',
    description: 'Учебная позиция: мифологический образ Артемиды для фестиваля или фотосессии.'
  },
  {
    id: 8,
    title: 'Звёздная чародейка',
    category: 'magic',
    price: 10500,
    discountPercent: 0,
    rating: null,
    isAvailable: true,
    image: '',
    description: 'Учебная позиция: магический образ с декоративными элементами для тематического мероприятия.'
  }
]
