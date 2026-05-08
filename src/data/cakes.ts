export interface Cake {
  id: number
  name: string
  description: string
  price: number
  image: string
}

export const cakes: Cake[] = [
  {
    id: 1,
    name: 'Кремовый замок',
    description: 'Нежный крем любого цвета на выбор, вафельная основа',
    price: 150,
    image: '/assets/catalog/KT1.jpg',
  },
  {
    id: 2,
    name: 'Малиновый рай',
    description: 'Воздушный крем, темная основа и ягода малины',
    price: 150,
    image: '/assets/catalog/KT2.jpg',
  },
  {
    id: 3,
    name: 'Фейерверк',
    description: 'Разноцветные крем, с бисквитной основой',
    price: 150,
    image: '/assets/catalog/KT3.jpg',
  },
  {
    id: 4,
    name: 'Шоколадный мир',
    description: 'Ореховая стружка, нежный крем и шоколадная основа',
    price: 150,
    image: '/assets/catalog/KT4.jpg',
  },
  {
    id: 5,
    name: 'Слезы дракона',
    description: 'Нежный крем любого цвета на выбор, вафельная основа',
    price: 150,
    image: '/assets/catalog/KT5.jpg',
  },
  {
    id: 6,
    name: 'Летняя фантазия',
    description: 'Украшения в форме сердец, для любимого человека',
    price: 150,
    image: '/assets/catalog/KT9.jpg',
  },
  {
    id: 7,
    name: 'Мыс безумия',
    description: 'Разноцветная основа, стружка и нежный крем',
    price: 150,
    image: '/assets/catalog/KT6.jpg',
  },
  {
    id: 8,
    name: 'Облачная сказка',
    description: 'Светлая основа, нежный крем со стружкой сверху',
    price: 150,
    image: '/assets/catalog/KT7.jpg',
  },
  {
    id: 9,
    name: 'Темный рыцарь',
    description: 'Тёмная основа, нежный крем и вкусные шарики',
    price: 150,
    image: '/assets/catalog/KT8.jpg',
  },
]

export const galleryImages: string[] = [
  '/assets/instagram/INST1.jpg',
  '/assets/instagram/INST2.jpg',
  '/assets/instagram/INST3.jpg',
  '/assets/instagram/INST4.jpg',
  '/assets/instagram/INST5.jpg',
  '/assets/instagram/INST6.jpg',
  '/assets/instagram/INST7.jpg',
  '/assets/instagram/INST8.jpg',
  '/assets/instagram/INST9.jpg',
]
