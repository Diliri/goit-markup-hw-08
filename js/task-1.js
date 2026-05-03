// З використанням властивостей і методів DOM-елементів,
// напиши скрипт, який:

// Порахує й виведе в консоль кількість категорій в ul#categories, тобто елементів li.item.
// Для кожного елемента li.item у списку ul#categories знайде й виведе в консоль текст заголовка елемента
// (тегу < h2 >) і кількість елементів у категорії(усіх < li >, вкладених у нього).

// 1. Отримуємо список усіх елементів li з класом 'item'
const categoriesList = document.querySelectorAll("#categories .item");

// 2. Виводимо загальну кількість категорій
console.log(`Number of categories: ${categoriesList.length}`);

// 3. Перебираємо кожну категорію за допомогою методу forEach
categoriesList.forEach((category) => {
  // Знаходимо текст заголовка h2 всередині поточної категорії
  const categoryName = category.querySelector("h2").textContent;

  // Знаходимо всі вкладені li всередині поточної категорії
  const elementsCount = category.querySelectorAll("ul li").length;

  // Виводимо результат у консоль
  console.log(`Category: ${categoryName}`);
  console.log(`Elements: ${elementsCount}`);
});
// Як це працює (покроковий розбір):
// querySelectorAll('#categories .item'): Ми вибираємо всі елементи списку, які мають клас item і знаходяться всередині контейнера з ID categories. Це повертає вузлову колекцію (NodeList).

// .length: Дозволяє нам миттєво дізнатися кількість знайдених категорій.

// Метод forEach: Ми проходимо по кожній категорії окремо. На кожній ітерації ми маємо доступ до конкретного вузла li.item.

// Пошук всередині елемента: Використовуючи category.querySelector('h2'), ми шукаємо заголовок не в усьому документі, а лише всередині поточної категорії. Аналогічно працює пошук вкладених li.
