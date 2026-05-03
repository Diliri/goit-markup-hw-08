// Завдання 5

// Напиши скрипт, який змінює колір фону елемента <body> через інлайн-стиль по кліку на button.change-color і задає це значення кольору текстовим вмістом для span.color.

// <div class="widget">
//   <p>Background color: <span class="color">-</span></p>
//   <button type="button" class="change-color">Change color</button>
// </div>

// Для генерування випадкового кольору використовуй функцію getRandomHexColor().

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

// Зверни увагу, що функція getRandomHexColor() повертає колір у hex-форматі, в той час, як колір фону на <body> буде у форматі rgb. Це нормально й не потребує якихось правок.

// На що буде звертати увагу ментор при перевірці:

// Фон на <body> задається тільки після кліку на button.change-color
// При кожному кліку на елемент button.change-color фон <body> зафарбовується новим рандомним кольором
// На <body> і span.color значення одного й того самого кольору

// 1. Знаходимо необхідні елементи в DOM
const body = document.body;
const colorSpan = document.querySelector(".color");
const changeColorBtn = document.querySelector(".change-color");

// 2. Додаємо слухача події 'click' на кнопку
changeColorBtn.addEventListener("click", () => {
  // Генеруємо новий випадковий колір
  const newColor = getRandomHexColor();

  // 3. Змінюємо фон body через інлайн-стиль
  body.style.backgroundColor = newColor;

  // 4. Записуємо значення кольору в текстовий контент span
  colorSpan.textContent = newColor;
});

// На що варто звернути увагу:
// Змінна newColor: Дуже важливо спочатку записати результат функції в змінну. Якщо викликати функцію окремо для body і окремо для span, вони отримають різні кольори, що буде помилкою.

// Інлайн-стилі: Коли ми пишемо body.style.backgroundColor, JavaScript додає атрибут style="background-color: ..." безпосередньо в тег <body> в HTML. Це має найвищий пріоритет у CSS.

// HEX vs RGB: Як і зазначено в завданні, у span ви побачите код на кшталт #a3f12e, а якщо перевірити властивість об'єкта в консолі, браузер може повернути rgb(163, 241, 46). Це стандартна поведінка браузерів, і виправляти це не потрібно.
