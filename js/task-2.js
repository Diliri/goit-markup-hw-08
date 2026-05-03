const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",
    alt: "Alpine Spring Meadows",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",
    alt: "Nature Landscape",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",
    alt: "Lighthouse Coast Sea",
  },
];

// Для виконання цього завдання найкраще підходить метод insertAdjacentHTML() у поєднанні з map() та join().
// Це дозволяє створити всю розмітку як один рядок і додати її в DOM за одну операцію

// 1. Пошук списку, куди будемо додавати елементи (ОБОВ'ЯЗКОВО)
const galleryList = document.querySelector(".gallery");

// Отже, Створюємо розмітку галереї за допомогою шаблонних рядків
const galleryMarkup = images
  .map(
    ({ url, alt }) =>
      `<li class="gallery-item">
      <img class="gallery-img" src="${url}" alt="${alt}" width="360">
    </li>`
  )
  .join("");

// Додаємо всі елементи в DOM за одну операцію
galleryList.insertAdjacentHTML("beforeend", galleryMarkup);

// Чому обрано саме таке рішення:
// Продуктивність: Використання insertAdjacentHTML з одним великим рядком набагато швидше, ніж виклик appendChild шість разів у циклі, оскільки DOM перемальовується лише один раз.

// Чистота коду: Деструктуризація об'єкта ({ url, alt }) у методі map робить код більш читабельним.

// Гнучкість CSS: Використання flex-wrap та розрахунок flex-basis дозволяють галереї залишатися адаптивною.
