const developer = {
    name: "Ахилес",
    position: "Junior Web Developer",
    age: 20,
    projectCount: 6,
    monthsLearning: 1,
    isAvailable: true,
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"], 
    contacts: {
        email: "adolf@example.com",
        phone: "+996999999999",
        city: "Бишкек",}
    
    
};

console.log("Имя: " + developer.name);
console.log("Профессия: " + developer.position);

console.log(typeof developer.name);        // "string"
console.log(typeof developer.age);         // "number"
console.log(typeof developer.projectCount);// "number"
console.log(typeof developer.isAvailable); // "boolean"

console.log("Email: " + developer.contacts.email);
console.log("Телефон: " + developer.contacts.phone);
console.log("Город: " + developer.contacts.city);

console.log(developer["name"]);              // "Ахилес"
console.log(developer["contacts"]["city"]);  // "Бишкек"


console.log("Прежняя профессия: " + developer.position);

developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 2;    
developer["monthsLearning"] = developer["monthsLearning"] + 1;

console.log("Новая профессия: " + developer.position);
console.log("Проектов: " + developer.projectCount);
console.log("Месяцев обучения: " + developer.monthsLearning);

developer.status = "Учусь и работаю";                
developer.contacts["telegram"] = "@GenroAs";    

console.log(developer.status);
console.log(developer.contacts.telegram);

console.log("name" in developer);              // true  
console.log("portfolioUrl" in developer);      // false 
console.log("contacts" in developer);          // true 
console.log("email" in developer.contacts);    // true 


developer.middleName = undefined;   
developer.contacts.telegram = null;    

console.log("middleName" in developer);                  // true
console.log(developer.middleName === undefined);         // true
console.log("telegram" in developer.contacts);           // true
console.log(developer.contacts.telegram === null);       // true


developer.tempNote = "временная заметка";
delete developer.tempNote;

console.log("tempNote" in developer);   // false 
console.log(developer.tempNote);        // undefined 

const heroName = document.querySelector("#developer-name");
heroName.textContent = "Привет! Я " + developer.name + " 👋";

const heroPosition = document.querySelector("#developer-position");
heroPosition.textContent = developer.position;

const aboutCity = document.querySelector("#developer-city");
const aboutEmail = document.querySelector("#developer-email");
aboutCity.textContent = "Город: " + developer.contacts.city;
aboutEmail.textContent = "Email: " + developer.contacts.email;


const statProjects = document.querySelector("#stat-projects");
const statExperience = document.querySelector("#stat-experience");
const statSkills = document.querySelector("#stat-skills");
statProjects.textContent = developer.projectCount;
statExperience.textContent = developer.monthsLearning;
statSkills.textContent = developer.skills.length; 

const aboutAvailability = document.querySelector("#developer-availability");
let availabilityText;

if (developer.isAvailable === true) {
    availabilityText = "Открыт к новым проектам";
} else {
    availabilityText = "Сейчас не принимаю проекты";
}

aboutAvailability.textContent = availabilityText;


console.log(developer.skills);
console.log(typeof developer.skills); //typeof [] возвращает "object"

console.log(developer.skills[0]);                          // "HTML"
console.log(developer.skills[2]);                          // "JavaScript"
console.log(developer.skills[developer.skills.length - 1]);// "Figma"

const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было: " + oldSkill);
console.log("Стало: " + developer.skills[2]);
developer.skills[2] = oldSkill; 

const skillsCount = document.querySelector("#skills-count");
skillsCount.textContent = developer.skills.length;   // 5

const newLength = developer.skills.push("React");
console.log("Новая длина: " + newLength);
console.log("Добавлен: " + developer.skills[developer.skills.length - 1]);
skillsCount.textContent = developer.skills.length;   // сейчас 6

const removedSkill = developer.skills.pop();
console.log("Удалён: " + removedSkill);              // "React"
skillsCount.textContent = developer.skills.length;   // снова 5

for (let i = 0; i < developer.skills.length; i++) {
    console.log(i + ": " + developer.skills[i]);      // 0..4
}

let counter = 0;
while (counter < developer.skills.length) {
    console.log("while: " + developer.skills[counter]);
    counter++;                                       // без этого цикл бесконечный
}

for (const skill of developer.skills) {
    console.log("for...of: " + skill);               // навык без индекса
}

developer.services = [
    { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
console.log(developer.services[0].title);   // "Лендинги"
console.log(developer.services.length);     // 3

developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});
console.log(developer.services.length);     // 4

function sayHello() {
    console.log("Привет, Growing Landing!");
}

sayHello();   // 1-е сообщение
sayHello();   // 2-е сообщение

// name — ПАРАМЕТР (имя в объявлении функции).
function greet(name) {
    console.log("Привет, " + name);
}

greet("Айбек");   // "Айбек" — АРГУМЕНТ (значение при вызове)
greet("Алина");   // "Алина" — другой аргумент

function calculateTotal(price, quantity) {
    return price * quantity;
}

const total = calculateTotal(500, 3);
console.log(total);                      // 1500
console.log(calculateTotal(500, 3));     // 1500



function calculateDiscount(price, percent) {
    return price - price * percent / 100;
}

const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);                 // 850

function printNumber() {
    console.log(10);          
}

function returnNumber() {
    return 10;                
}

const a = printNumber();      // в консоли появится 10, но a === undefined
const b = returnNumber();     // в консоль ничего не выводится, b === 10
console.log(a);               // undefined
console.log(b);               // 10

function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;   // info — ЛОКАЛЬНАЯ переменная
    return info;                                   
}

console.log(getDeveloperInfo());

const getProjectCount = function () {
    return developer.projectCount;
};

console.log(getProjectCount());   

const getExperience = () => developer.monthsLearning;  

console.log(getExperience());


// Function Declaration можно вызвать ДО строки объявления:
console.log(first());   // работает

function first() {      // Function Declaration
    return "JavaScript";
}

const second = function () {   // Function Expression
    return "JavaScript";
};

const third = () => "JavaScript";   // Arrow Function

console.log(first(), second(), third());   // JavaScript JavaScript JavaScript

function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}

showSkills(developer.skills);   

// Функция только СОЗДАЁТ и ВОЗВРАЩАЕТ span, на страницу его не добавляет.
function createSkillTag(skill) {
    const span = document.createElement("span");
    span.classList.add("skill");        // реальный класс бейджа из css/styles.css
    span.textContent = skill;
    return span;
}

function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    container.replaceChildren();      

    for (let i = 0; i < skills.length; i++) {
        const tag = createSkillTag(skills[i]);
        container.appendChild(tag);
    }
}

renderSkills(developer.skills);

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");   // 01, 02, 03, 04

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);

    return card;                        // возвращаем article, на страницу не добавляем
}

function renderServices(services) {
    const container = document.querySelector("#services-list");
    container.replaceChildren();        // очищаем перед выводом

    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard(services[i], i);
        container.appendChild(card);
    }
}

renderServices(developer.services);

console.log(developer.services.length);   // 4

renderSkills(developer.skills);
renderServices(developer.services);       

const oldTitle = developer.services[1].title;
developer.services[1].title = "Адаптивная вёрстка сайтов";
renderServices(developer.services);
console.log(document.querySelector("#services-list").children.length);   
console.log(document.querySelector("#services-list .service-card:nth-child(2) h3").textContent);   

developer.services[1].title = oldTitle;
renderServices(developer.services);


const themeBtn = document.querySelector(".theme-toggle");   
console.log(themeBtn);                                      

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");           
    themeBtn.textContent = isDark ? "☀" : "☾";                        
    themeBtn.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
    themeBtn.setAttribute("aria-pressed", String(isDark));            
}

themeBtn.addEventListener("click", (event) => {            
    console.log(event.type, event.target);                
    document.body.classList.toggle("dark");                 
    updateThemeButton();                                   
});

updateThemeButton();

const faqQuestions = document.querySelectorAll(".faq-question");   
console.log("Вопросов FAQ:", faqQuestions.length);                

for (const question of faqQuestions) {
    console.log("Вопрос:", question.textContent.trim());
}

function setFaqState(item, isOpen) {
    const button = item.querySelector(".faq-question");
    const icon = button.querySelector("span");
    item.classList.toggle("active", isOpen);                      
    button.setAttribute("aria-expanded", String(isOpen));
    icon.textContent = isOpen ? "−" : "＋";                       
}

function toggleFaq(button) {
    const item = button.closest(".faq-item");                      
    const wasOpen = item.classList.contains("active");

    for (const other of document.querySelectorAll(".faq-item")) {  
        setFaqState(other, false);
    }
    if (!wasOpen) {                                               
        setFaqState(item, true);
    }
}

for (const question of faqQuestions) {
    question.addEventListener("click", () => toggleFaq(question));
}

const reviews = [                                                  
    { text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»", author: "Алина М.", initials: "АМ", rating: 5 },
    { text: "«Понятная структура и аккуратный код. Видно, что проект развивается от лекции к лекции.»", author: "Бекзат Т.", initials: "БТ", rating: 4 },
    { text: "«Тёмная тема и раскрывающиеся вопросы сделали сайт по-настоящему интерактивным.»", author: "Айгерим К.", initials: "АК", rating: 5 }
];
let currentIndex = 0;
console.log(reviews[currentIndex]);

const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");
const reviewAvatar = document.querySelector(".review-avatar");
const prevReviewBtn = document.querySelector("#prev-review");
const nextReviewBtn = document.querySelector("#next-review");

function renderSlide() {                                           
    const review = reviews[currentIndex];
    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewAvatar.textContent = review.initials;
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");
    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

function nextSlide() {                                           
    currentIndex = (currentIndex + 1) % reviews.length;            
    renderSlide();
}

function prevSlide() {                                             
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;   
    renderSlide();
}

nextReviewBtn.addEventListener("click", nextSlide);           
prevReviewBtn.addEventListener("click", prevSlide);
renderSlide();                                                    



/* =====================================================================
   ЛАБОРАТОРНАЯ №12. Методы массивов и динамическое портфолио
   (без небезопасной вставки HTML, без поиска по тексту)
   ===================================================================== */

/* ---------- Задание 01. Массив проектов: 12 объектов (по 4 лендинга, магазина, приложения) ---------- */
const projects = [
    {
        id: 1,
        title: "Creative Studio",
        description: "Одностраничный сайт креативного агентства с крупным героем и портфолио.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2026,
        image: "Img/projects/landing-1.svg"
    },
    {
        id: 2,
        title: "Digital Space",
        description: "Лендинг цифровой студии с анимированными блоками и формой заявки.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "Img/projects/landing-2.svg"
    },
    {
        id: 3,
        title: "Travel Mood",
        description: "Яркая страница путешествий: маршруты, цены и галерея.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2023,
        image: "Img/projects/landing-3.svg"
    },
    {
        id: 4,
        title: "Fit Start",
        description: "Промо-страница фитнес-клуба с расписанием и тарифами.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "Img/projects/landing-4.svg"
    },
    {
        id: 5,
        title: "Sneaker Hub",
        description: "Магазин кроссовок с каталогом, фильтрами и корзиной.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "Img/projects/shop-1.svg"
    },
    {
        id: 6,
        title: "Coffee Corner",
        description: "Онлайн-магазин кофе и аксессуаров с карточками товаров.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "Img/projects/shop-2.svg"
    },
    {
        id: 7,
        title: "Book Nest",
        description: "Интернет-магазин книг с рейтингом и подборками.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2025,
        image: "Img/projects/shop-3.svg"
    },
    {
        id: 8,
        title: "Plant Place",
        description: "Магазин комнатных растений с адаптивной сеткой товаров.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2023,
        image: "Img/projects/shop-4.svg"
    },
    {
        id: 9,
        title: "Task Flow",
        description: "Планировщик задач с категориями, приоритетами и статусами.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "Img/projects/app-1.svg"
    },
    {
        id: 10,
        title: "Budget Pal",
        description: "Приложение учёта расходов с диаграммами по категориям.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4,
        year: 2025,
        image: "Img/projects/app-2.svg"
    },
    {
        id: 11,
        title: "Weather Now",
        description: "Погодное приложение с прогнозом на неделю.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2024,
        image: "Img/projects/app-3.svg"
    },
    {
        id: 12,
        title: "Habit Track",
        description: "Трекер привычек с календарём и счётчиком серий.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2023,
        image: "Img/projects/app-4.svg"
    }
];
console.log("Проектов в массиве:", projects.length);   // 12

/* ---------- Задание 04. map(): массив названий (исходные объекты не меняются) ---------- */
const projectTitles = projects.map(project => project.title);
console.log(projectTitles);
console.log(projectTitles.length === projects.length);   // true

/* ---------- Задание 05. find(): проект по ID ---------- */
const foundProject = projects.find(project => project.id === 5);
console.log(foundProject);                                // объект Sneaker Hub
const missingProject = projects.find(project => project.id === 999);
console.log(missingProject);                              // undefined
// Нельзя писать missingProject.title: у undefined нет свойств -> TypeError.
if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log("Проект с таким ID не найден");
}

/* ---------- Задание 06. some() + includes(): есть ли технология ---------- */
const hasReact = projects.some(project => project.technologies.includes("React"));
const hasVue = projects.some(project => project.technologies.includes("Vue"));
console.log(hasReact);   // true
console.log(hasVue);     // false

/* ---------- Единое состояние (задания 13 и 15) ---------- */
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
const PAGE_SIZE = 4;

/* ---------- Элементы страницы ---------- */
const projectsList = document.querySelector("#projects-list");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countEl = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreBtn = document.querySelector("#show-more");

/* ---------- Задание 07. Одна карточка проекта (без HTML-строк) ---------- */
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.classList.add("project-image");
    image.src = project.image;
    image.alt = "Превью проекта " + project.title;
    image.loading = "lazy";

    const body = document.createElement("div");
    body.classList.add("project-body");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.classList.add("project-tags");
    project.technologies.forEach(tech => {
        const tag = document.createElement("span");
        tag.classList.add("project-tag");
        tag.textContent = tech;
        tags.appendChild(tag);
    });

    const info = document.createElement("div");
    info.classList.add("project-info");

    const rating = document.createElement("span");
    rating.classList.add("project-rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
    rating.setAttribute("aria-label", "Рейтинг: " + project.rating + " из 5");

    const year = document.createElement("span");
    year.textContent = project.year;

    info.appendChild(rating);
    info.appendChild(year);

    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(info);

    card.appendChild(image);
    card.appendChild(body);

    return card;
}

/* ---------- Задание 08. Вывод первых limit карточек ---------- */
function renderProjects(list, limit = 4) {
    projectsList.textContent = "";                 // очищаем контейнер, чтобы не было дублей
    list.slice(0, limit).forEach(project => {
        projectsList.appendChild(createProjectCard(project));
    });
}

/* ---------- Задание 09. Фильтр по категории ---------- */
function filterProjects(list, category = "all") {
    if (category === "all") {
        return list;
    }
    return list.filter(project => project.category === category);
}

/* ---------- Задание 10. Фильтр по технологии ---------- */
function filterByTechnology(list, technology = "all") {
    if (technology === "all") {
        return list;
    }
    return list.filter(project => project.technologies.includes(technology));
}

/* ---------- Задание 11. Сортировка (на копии массива) ---------- */
function sortProjects(list, sortBy = "default") {
    const copy = [...list];                        // Spread: исходный массив не переставляется
    if (sortBy === "title-asc") {
        copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "title-desc") {
        copy.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "rating") {
        copy.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "year") {
        copy.sort((a, b) => b.year - a.year);
    }
    return copy;                                   // "default" — исходный порядок
}

/* ---------- Задание 12. Счётчик: найдено из всего и сколько показано ---------- */
function updateCounter(count) {
    const shown = Math.min(count, limit);
    countEl.textContent =
        "Найдено: " + count + " из " + projects.length + " • Показано: " + shown;
}

/* ---------- Задание 14. Empty State и кнопка «Показать ещё» ---------- */
function updateEmptyState(list) {
    emptyState.classList.toggle("hidden", list.length > 0);        // сообщение только при 0
    showMoreBtn.classList.toggle("hidden", limit >= list.length);  // кнопка скрыта, если всё показано
}

/* ---------- Задание 15. Единое обновление интерфейса ---------- */
function updateProjects() {
    let result = filterProjects(projects, category);       // 1. категория
    result = filterByTechnology(result, technology);       // 2. технология (на результате шага 1)
    result = sortProjects(result, sortBy);                 // 3. сортировка (на результате шага 2)
    renderProjects(result, limit);                         // 4. карточки
    updateCounter(result.length);                          // 5. счётчик
    updateEmptyState(result);                              // 6. Empty State и кнопка
}

/* ---------- Задание 13. «Показать ещё»: 4 -> 8 -> 12 ---------- */
function showMore() {
    limit = limit + PAGE_SIZE;
    updateProjects();
}

/* ---------- Обработчики (все вызывают updateProjects) ---------- */
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        category = button.dataset.category;                 // data-category
        limit = PAGE_SIZE;                                  // сбрасываем лимит
        categoryButtons.forEach(item => {
            const isActive = item === button;
            item.classList.toggle("active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });
        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = PAGE_SIZE;
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = PAGE_SIZE;
    updateProjects();
});

showMoreBtn.addEventListener("click", showMore);

updateProjects();                                           // начальный вызов: 4 из 12
