export const initialRecipes = [
  {
    id: 'rice-bowl',
    title: 'Herbed Rice Bowl',
    prepTime: 20,
    baseServings: 2,
    ingredients: [
      { name: 'Rice', quantity: 100, unit: 'g' },
      { name: 'Chickpeas', quantity: 200, unit: 'g' },
      { name: 'Cucumber', quantity: 1, unit: 'whole' },
      { name: 'Olive oil', quantity: 2, unit: 'tbsp' },
    ],
    steps: ['Rinse the rice until the water runs mostly clear.', 'Cook the rice and chickpeas until tender.', 'Slice the cucumber and combine everything.', 'Drizzle with olive oil and season to taste.'],
  },
  {
    id: 'pasta',
    title: 'Garden Tomato Pasta',
    prepTime: 30,
    baseServings: 4,
    ingredients: [
      { name: 'Pasta', quantity: 400, unit: 'g' },
      { name: 'Cherry tomatoes', quantity: 300, unit: 'g' },
      { name: 'Basil', quantity: 15, unit: 'g' },
    ],
    steps: ['Boil the pasta in salted water.', 'Sauté tomatoes until softened.', 'Fold in the pasta and torn basil.', 'Serve warm.'],
  },
  {
    id: 'toast',
    title: 'Avocado Breakfast Toast',
    prepTime: 10,
    baseServings: 2,
    ingredients: [
      { name: 'Bread', quantity: 2, unit: 'slices' },
      { name: 'Avocado', quantity: 1, unit: 'whole' },
      { name: 'Lemon juice', quantity: 1, unit: 'tbsp' },
    ],
    steps: ['Toast the bread.', 'Mash avocado with lemon juice.', 'Spread onto toast and serve.'],
  },
]
