"use strict";

/*
    Лабораторна робота №10
    Робота з циклами в JavaScript

    Виконав: Мартинець Олег
    Група: МТ-41
    Порядковий номер: 17
    Варіант: 1
*/


// ==========================================
// ЗАВДАННЯ 1. Побудова ромба із цифр
// ==========================================

function task1() {

    const input = prompt(
        "Введіть розмір ромба n (від 1 до 9):",
        "3"
    );

    // Перевірка скасування введення.

    if (input === null) {

        return "Виконання завдання скасовано.";

    }

    const n = Number(input);

    // Перевірка правильності введеного значення.

    if (!Number.isInteger(n) || n < 1 || n > 9) {

        alert("Помилка! Введіть ціле число від 1 до 9.");

        return "Помилка: неправильний розмір ромба.";

    }

    let result = "";


    // Побудова верхньої частини ромба.

    for (let i = 1; i <= n; i++) {

        // Додавання пробілів.

        for (let j = 0; j < n - i; j++) {

            result += " ";

        }

        // Зростаюча послідовність цифр.

        for (let j = 1; j <= i; j++) {

            result += j;

        }

        // Спадна послідовність цифр.

        for (let j = i - 1; j >= 1; j--) {

            result += j;

        }

        result += "\n";

    }


    // Побудова нижньої частини ромба.

    for (let i = n - 1; i >= 1; i--) {

        // Додавання пробілів.

        for (let j = 0; j < n - i; j++) {

            result += " ";

        }

        // Зростаюча послідовність цифр.

        for (let j = 1; j <= i; j++) {

            result += j;

        }

        // Спадна послідовність цифр.

        for (let j = i - 1; j >= 1; j--) {

            result += j;

        }

        result += "\n";

    }


    // Виведення результату.

    console.log("Завдання 1. Ромб із цифр");

    console.log("Розмір ромба:", n);

    console.log(result);

    alert("Ромб успішно побудовано!");

    return "Розмір ромба: " + n + "\n\n" + result;

}


// ==========================================
// ЗАВДАННЯ 2. Побудова числового ряду
// та обчислення його суми
// ==========================================

function task2() {

    const input = prompt(
        "Введіть кількість членів числового ряду n:",
        "5"
    );


    // Перевірка скасування введення.

    if (input === null) {

        return "Виконання завдання скасовано.";

    }


    const n = Number(input);


    // Перевірка правильності введеного значення.

    if (!Number.isInteger(n) || n <= 0 || n > 10000) {

        alert("Введіть ціле число від 1 до 10000!");

        return "Помилка: неправильна кількість членів ряду.";

    }


    let sum = 0;

    let series = "";

    let i = 1;


    // Побудова ряду за допомогою циклу while.
    // Формула: S = 1 + 1/2 + 1/3 + ... + 1/n.

    while (i <= n) {

        sum += 1 / i;


        if (i === 1) {

            series += "1";

        } else {

            series += " + 1/" + i;

        }


        i++;

    }


    // Формування результату.

    const result =
        "Кількість членів ряду: " + n +
        "\n\nЧисловий ряд:\nS = " + series +
        "\n\nСума ряду:\nS = " + sum.toFixed(6);


    // Виведення результатів у консоль.

    console.log("Завдання 2. Сума числового ряду");

    console.log("Кількість членів:", n);

    console.log("S = " + series);

    console.log("Сума ряду:", sum);


    // Виведення результату користувачеві.

    alert("Сума числового ряду: " + sum.toFixed(6));

    return result;

}


// ==========================================
// ЗАВДАННЯ 3. Гра «Вгадай число»
// ==========================================

function task3() {

    // Генерування випадкового числа від 1 до 20.

    const secretNumber = Math.floor(Math.random() * 20) + 1;

    let guess;

    let attempts = 0;

    let history = "";

    let hint = "Вгадайте число від 1 до 20.";


    console.log("Завдання 3. Гра «Вгадай число»");

    console.log("Гра розпочалася!");


    alert(
        "Гра «Вгадай число»!\n\n" +
        "Комп'ютер загадав число від 1 до 20.\n" +
        "Спробуйте його вгадати.\n" +
        "Після кожної спроби ви отримаєте підказку."
    );


    // Цикл виконується до правильного вгадування числа.

    do {

        const input = prompt(
            hint + "\n\nВведіть ваше число:"
        );


        // Перевірка скасування гри.

        if (input === null) {

            console.log("Гру скасовано.");

            return (
                "Гру скасовано користувачем.\n\n" +
                "Кількість спроб: " + attempts +
                "\n\nІсторія гри:\n" + history
            );

        }


        guess = Number(input);


        // Перевірка правильності введеного числа.

        if (
            !Number.isInteger(guess) ||
            guess < 1 ||
            guess > 20
        ) {

            alert("Помилка! Введіть ціле число від 1 до 20.");

            hint = "Введено неправильне значення.";

            continue;

        }


        attempts++;


        console.log(
            "Спроба №" + attempts + ": " + guess
        );


        // Порівняння числа користувача із загаданим.

        if (guess < secretNumber) {

            hint = "Загадане число більше!";

            history +=
                "Спроба №" + attempts +
                ": " + guess +
                " — загадане число більше.\n";

            console.log(hint);

            alert(hint);

        } else if (guess > secretNumber) {

            hint = "Загадане число менше!";

            history +=
                "Спроба №" + attempts +
                ": " + guess +
                " — загадане число менше.\n";

            console.log(hint);

            alert(hint);

        } else {

            history +=
                "Спроба №" + attempts +
                ": " + guess +
                " — правильно!\n";

            console.log("Число вгадано!");

        }


    } while (guess !== secretNumber);


    // Повідомлення про перемогу.

    alert(
        "Вітаємо! Ви вгадали число!\n\n" +
        "Загадане число: " + secretNumber +
        "\nКількість спроб: " + attempts
    );


    // Формування остаточного результату.

    const result =
        "Вітаємо! Ви перемогли!\n\n" +
        "Загадане число: " + secretNumber +
        "\nКількість спроб: " + attempts +
        "\n\nІсторія гри:\n" + history;


    console.log("Загадане число:", secretNumber);

    console.log("Кількість спроб:", attempts);

    console.log("Гру завершено.");


    return result;

}


// ==========================================
// ІНФОРМАЦІЯ ПРО ЗАВДАННЯ
// ==========================================

const tasks = [

    {
        id: 1,

        title: "Завдання 1. Побудова ромба із цифр",

        description:
            "Розробити скрипт, який виводить ромб " +
            "із цифр заданого розміру n, введеного " +
            "користувачем через prompt().",

        explanation:
            "Для побудови ромба використовуються " +
            "вкладені цикли for. Спочатку формується " +
            "верхня частина ромба, у якій кількість " +
            "цифр поступово збільшується. Після цього " +
            "формується нижня частина, у якій кількість " +
            "цифр зменшується. Пробіли забезпечують " +
            "правильне вирівнювання ромба.",

        execute: task1
    },

    {
        id: 2,

        title: "Завдання 2. Сума числового ряду",

        description:
            "Побудувати числовий ряд " +
            "S = 1 + 1/2 + 1/3 + ... + 1/n " +
            "та обчислити його суму. Значення n " +
            "користувач вводить через prompt().",

        explanation:
            "Для обчислення суми використовується " +
            "цикл while. На кожній ітерації до змінної " +
            "sum додається значення 1/i. Лічильник i " +
            "збільшується на одиницю, поки не досягне " +
            "заданого значення n. Одночасно формується " +
            "текстове представлення числового ряду.",

        execute: task2
    },

    {
        id: 3,

        title: "Завдання 3. Гра «Вгадай число»",

        description:
            "Програма загадує випадкове число від 1 до 20. " +
            "Користувач намагається його вгадати, " +
            "отримуючи підказки «більше» або «менше». " +
            "Гра триває до правильного вгадування числа.",

        explanation:
            "Випадкове число генерується за допомогою " +
            "Math.random() та Math.floor(). Для повторення " +
            "спроб використовується цикл do-while, який " +
            "гарантує щонайменше одне введення числа. " +
            "Умовний оператор if...else порівнює введене " +
            "число із загаданим та формує підказку. " +
            "Після правильного вгадування цикл завершується.",

        execute: task3
    }

];


// ==========================================
// ПІДКЛЮЧЕННЯ HTML-ЕЛЕМЕНТІВ
// ==========================================

const resultPanel = document.getElementById("resultPanel");

const taskTitle = document.getElementById("taskTitle");

const taskDescription = document.getElementById(
    "taskDescription"
);

const taskOutput = document.getElementById("taskOutput");

const taskCode = document.getElementById("taskCode");

const taskExplanation = document.getElementById(
    "taskExplanation"
);

const taskButtons = document.querySelectorAll("[data-task]");

const repeatButton = document.getElementById("repeatTask");

const closeButton = document.getElementById("closeTask");


// Змінна для зберігання поточного завдання.

let currentTask = null;


// ==========================================
// ВІДКРИТТЯ ТА ВИКОНАННЯ ЗАВДАННЯ
// ==========================================

function openTask(id) {

    const task = tasks.find(function (item) {

        return item.id === id;

    });


    if (!task) {

        return;

    }


    currentTask = id;


    // Виведення інформації про завдання.

    taskTitle.textContent = task.title;

    taskDescription.textContent = task.description;

    taskExplanation.textContent = task.explanation;

    taskCode.textContent = task.execute.toString();

    taskOutput.textContent = "Очікування введення даних...";


    // Відкриття панелі результатів.

    resultPanel.classList.add("visible");


    // Виконання вибраного завдання.

    console.group(task.title);

    try {

        const result = task.execute();

        taskOutput.textContent = result;

        console.log("Результат виконання:");

        console.log(result);

    } catch (error) {

        taskOutput.textContent =
            "Виникла помилка: " + error.message;

        console.error(error);

    } finally {

        console.groupEnd();

    }


    // Прокручування сторінки до результату.

    resultPanel.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


// ==========================================
// ОБРОБНИКИ КНОПОК ЗАВДАНЬ
// ==========================================

taskButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const id = Number(this.dataset.task);

        openTask(id);

    });

});


// ==========================================
// ПОВТОРНЕ ВИКОНАННЯ ЗАВДАННЯ
// ==========================================

repeatButton.addEventListener("click", function () {

    if (currentTask !== null) {

        openTask(currentTask);

    }

});


// ==========================================
// ЗАКРИТТЯ ПАНЕЛІ РЕЗУЛЬТАТІВ
// ==========================================

closeButton.addEventListener("click", function () {

    resultPanel.classList.remove("visible");

    currentTask = null;

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ==========================================
// ПОВІДОМЛЕННЯ ПРО ЗАВАНТАЖЕННЯ СТОРІНКИ
// ==========================================

console.log("======================================");
console.log("ЛАБОРАТОРНА РОБОТА №10");
console.log("Робота з циклами в JavaScript");
console.log("Виконав: Мартинець Олег");
console.log("Група: МТ-41");
console.log("Порядковий номер: 17");
console.log("Варіант: 1");
console.log("======================================");
console.log("Програма успішно завантажена.");
console.log("Виберіть завдання на вебсторінці.");