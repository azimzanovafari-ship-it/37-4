const menu = [
  { id: 1, title: "Овсянка", category: "breakfast", price: 200 },
  { id: 2, title: "Кофе", category: "drinks", price: 150 },
  { id: 3, title: "Шашлык", category: "lunch", price: 400 },
  { id: 4, title: "Сок", category: "drinks", price: 120 },
  { id: 5, title: "Омлет", category: "breakfast", price: 250 },
];

const results = document.getElementById("results");

// Часть 1: filter()
const breakfastDishes = menu.filter(item => item.category === "breakfast");

function getByCategory(category) {
  return menu.filter(item => item.category === category);
}

// Часть 2: map()
const titles = menu.map(item => item.title);

const formattedMenu = menu.map(item => ({
  name: item.title,
  cost: `${item.price} сом`
}));

// Часть 3: find() и some()
const expensiveDish = menu.find(item => item.price > 300);
const hasCheapDish = menu.some(item => item.price < 100);

// Часть 4: reduce()
const totalPrice = menu.reduce((sum, item) => sum + item.price, 0);

const categoryCount = menu.reduce((acc, item) => {
  acc[item.category] = (acc[item.category] || 0) + 1;
  return acc;
}, {});

// Вывод результатов на страницу
results.innerHTML = `
  <p><strong>Breakfast dishes:</strong> ${JSON.stringify(breakfastDishes)}</p>
  <p><strong>Drinks by function:</strong> ${JSON.stringify(getByCategory("drinks"))}</p>
  <p><strong>Titles:</strong> ${JSON.stringify(titles)}</p>
  <p><strong>Formatted Menu:</strong> ${JSON.stringify(formattedMenu)}</p>
  <p><strong>Expensive Dish:</strong> ${JSON.stringify(expensiveDish)}</p>
  <p><strong>Has cheap dish?:</strong> ${hasCheapDish}</p>
  <p><strong>Total Price:</strong> ${totalPrice} сом</p>
  <p><strong>Category Count:</strong> ${JSON.stringify(categoryCount)}</p>
`;
