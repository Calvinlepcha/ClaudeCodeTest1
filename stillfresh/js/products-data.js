var PRODUCTS = [
  {
    id: 'mango-slices',
    name: 'Mango Slices',
    price: 349,
    weight: '100g',
    description: 'Sweet Sikkim mangoes, carefully dehydrated to lock in tropical flavor. A chewy, golden treat.',
    tags: ['bestseller'],
    color: '#E8A838'
  },
  {
    id: 'apple-rings',
    name: 'Apple Rings',
    price: 299,
    weight: '80g',
    description: 'Crisp apple rings from Sikkim orchards. Lightly sweet with a satisfying crunch.',
    tags: ['bestseller'],
    color: '#C0392B'
  },
  {
    id: 'kiwi-chips',
    name: 'Kiwi Chips',
    price: 399,
    weight: '75g',
    description: 'Tangy kiwi slices with a vibrant green hue. A zesty, nutrient-packed snack.',
    tags: ['new'],
    color: '#6B8E23'
  },
  {
    id: 'orange-slices',
    name: 'Orange Slices',
    price: 279,
    weight: '90g',
    description: 'Juicy Sikkim oranges, sun-dried to perfection. Bursting with natural citrus sweetness.',
    tags: ['bestseller'],
    color: '#E67E22'
  },
  {
    id: 'pineapple-rings',
    name: 'Pineapple Rings',
    price: 329,
    weight: '85g',
    description: 'Tropical pineapple rings with a caramelized sweetness. Perfect for on-the-go snacking.',
    tags: ['new'],
    color: '#D4AC0D'
  },
  {
    id: 'mixed-fruit-medley',
    name: 'Mixed Fruit Medley',
    price: 449,
    weight: '120g',
    description: 'A curated blend of our finest dehydrated fruits. The ultimate sampler for fruit lovers.',
    tags: ['bestseller', 'new'],
    color: '#8E44AD'
  }
];

function getProductById(id) {
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].id === id) return PRODUCTS[i];
  }
  return null;
}
