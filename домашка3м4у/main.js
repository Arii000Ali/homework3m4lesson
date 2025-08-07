const menu = [
  { id: 1, title: "Овсянка", category: "breakfast", price: 200 },
  { id: 2, title: "Кофе", category: "drinks", price: 150 },
  { id: 3, title: "Шашлык", category: "lunch", price: 400 },
  { id: 4, title: "Сок", category: "drinks", price: 120 },
  { id: 5, title: "Омлет", category: "breakfast", price: 250 },
];

let breakfastItems = menu.filter(item => item.category === "breakfast");
console.log(breakfastItems);

function getByCategory(category) {
    return menu.filter(item => item.category ===category);
};
console.log(getByCategory ("drinks")
);

let dishTitles = menu.map(item => item.title);
console.log(dishTitles);

let renamedMenu = menu.map(item => {
    return {
        name: item.title,
        cost: `${item.price} KGZsom`
    };
});
console.log(renamedMenu);
let expensiveDish = menu.find(item => item.price > 300);
console.log(expensiveDish);
let cheapDish = menu.some(item => item.price < 300);
console.log(cheapDish);


let priceAllJfDich = menu.reduce((sum, item) => sum + item.price, 0);
console.log(priceAllJfDich);

const getCountByCategory = (arr) => {
  console.log(
    arr.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
    }, {})
  );
};

getCountByCategory(menu);
