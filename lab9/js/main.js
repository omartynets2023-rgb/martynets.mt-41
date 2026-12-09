"use strict";

/*
    Лабораторна робота №9
    Ініціалізація змінних.
    Робота з JavaScript в консолі браузера.

    Виконав: Мартинець Олег
    Група: МТ-41
*/


// ==========================================
// ЗАВДАННЯ 1. Механізм hoisting
// ==========================================

function task1(log) {

    log("Перевірка var:");

    log(a);
    // Результат: undefined.

    var a = 10;

    log("Після ініціалізації a:", a);
    // Результат: 10.


    log("\nПеревірка let:");

    try {
        log(b);
        // Результат: ReferenceError.
    } catch (error) {
        log(error.name + ": " + error.message);
    }

    let b = 20;

    log("Після ініціалізації b:", b);
    // Результат: 20.


    log("\nПеревірка const:");

    try {
        log(c);
        // Результат: ReferenceError.
    } catch (error) {
        log(error.name + ": " + error.message);
    }

    const c = 30;

    log("Після ініціалізації c:", c);
    // Результат: 30.

}


// ==========================================
// ЗАВДАННЯ 2. Область видимості змінних
// ==========================================

function task2(log) {

    function testScope() {

        if (true) {

            var x = 5;
            let y = 10;
            const z = 15;

            log("Всередині блоку if:");

            log("x =", x);
            // Результат: 5.

            log("y =", y);
            // Результат: 10.

            log("z =", z);
            // Результат: 15.

        }

        log("\nПісля блоку if:");

        log("x =", x);
        // Результат: 5.

        try {
            log(y);
            // Результат: ReferenceError.
        } catch (error) {
            log(error.name + ": " + error.message);
        }

        try {
            log(z);
            // Результат: ReferenceError.
        } catch (error) {
            log(error.name + ": " + error.message);
        }

    }

    testScope();

}


// ==========================================
// ЗАВДАННЯ 3. Приведення типів
// ==========================================

function task3(log) {

    log('5 + "5" =', 5 + "5");
    // Результат: "55".

    log('"5" - 2 =', "5" - 2);
    // Результат: 3.

    log("true + false =", true + false);
    // Результат: 1.

    log("null + 1 =", null + 1);
    // Результат: 1.

    log("undefined + 1 =", undefined + 1);
    // Результат: NaN.

    log("0 == false =", 0 == false);
    // Результат: true.

    log("0 === false =", 0 === false);
    // Результат: false.

}


// ==========================================
// ЗАВДАННЯ 4. Об'єкти та Object.freeze()
// ==========================================

function task4(log) {

    const person = {
        name: "John",
        age: 30
    };

    log("Початковий об'єкт:");

    log({ ...person });


    person.age = 31;
    person.city = "New York";

    log("\nОб'єкт після зміни властивостей:");

    log({ ...person });

    /*
        Результат:
        name: "John"
        age: 31
        city: "New York"
    */


    log("\nСпроба повторного присвоєння:");

    try {

        person = {
            name: "Alice",
            age: 25
        };

        // Результат: TypeError.

    } catch (error) {

        log(error.name + ": " + error.message);

    }


    Object.freeze(person);

    log("\nОб'єкт заморожено:", Object.isFrozen(person));

    // Результат: true.


    log("\nСпроба змінити вік:");

    try {

        person.age = 40;

    } catch (error) {

        log(error.name + ": " + error.message);

    }


    log("\nСпроба додати нову властивість:");

    try {

        person.country = "USA";

    } catch (error) {

        log(error.name + ": " + error.message);

    }


    log("\nСпроба видалити властивість:");

    try {

        delete person.city;

    } catch (error) {

        log(error.name + ": " + error.message);

    }


    log("\nКінцевий стан об'єкта:");

    log({ ...person });

    /*
        Результат:
        name: "John"
        age: 31
        city: "New York"

        Після Object.freeze() властивості
        об'єкта залишилися незмінними.
    */

}


// ==========================================
// ЗАВДАННЯ 5. Визначення типів даних
// ==========================================

function task5(log) {

    function checkType(value) {

        return typeof value;

    }

    log("checkType(10):", checkType(10));
    // Результат: number.

    log('checkType("Hello"):', checkType("Hello"));
    // Результат: string.

    log("checkType(null):", checkType(null));
    // Результат: object.

    log("checkType(true):", checkType(true));
    // Результат: boolean.

    log("checkType(undefined):", checkType(undefined));
    // Результат: undefined.

    log('checkType(Symbol("id")):', checkType(Symbol("id")));
    // Результат: symbol.

    log(
        "checkType(9007199254740993n):",
        checkType(9007199254740993n)
    );
    // Результат: bigint.

    log(
        "checkType({name: 'Олег'}):",
        checkType({ name: "Олег" })
    );
    // Результат: object.

    log("checkType([1, 2, 3]):", checkType([1, 2, 3]));
    // Результат: object.

    log(
        "checkType(function() {}):",
        checkType(function () {})
    );
    // Результат: function.

    log("checkType(NaN):", checkType(NaN));
    // Результат: number.

}


// ==========================================
// ІНФОРМАЦІЯ ПРО ВСІ ЗАВДАННЯ
// ==========================================

const tasks = [

    {
        id: 1,

        title: "Завдання 1. Механізм hoisting",

        description:
            "Передбачити результат виконання коду для " +
            "змінних var, let та const до їх ініціалізації.",

        explanation:
            "Змінна var піднімається на початок своєї " +
            "області видимості та отримує значення undefined. " +
            "Змінні let і const до ініціалізації перебувають " +
            "у тимчасовій мертвій зоні. Звернення до них " +
            "викликає ReferenceError. Після ініціалізації " +
            "всі три змінні доступні.",

        execute: task1
    },

    {
        id: 2,

        title: "Завдання 2. Область видимості",

        description:
            "Визначити, які змінні будуть доступними " +
            "після завершення блоку if.",

        explanation:
            "Змінна var має функціональну область видимості, " +
            "тому x доступна після завершення блоку if. " +
            "Змінні let та const мають блокову область " +
            "видимості. Звернення до y та z за межами " +
            "блоку викликає ReferenceError.",

        execute: task2
    },

    {
        id: 3,

        title: "Завдання 3. Приведення типів",

        description:
            "Дослідити автоматичне перетворення типів " +
            "під час арифметичних операцій та порівнянь.",

        explanation:
            "Під час додавання числа до рядка число " +
            "перетворюється на рядок. Під час віднімання " +
            "рядок перетворюється на число. Значення true " +
            "перетворюється на 1, false та null — на 0. " +
            "Значення undefined при числовому перетворенні " +
            "дає NaN. Оператор == виконує приведення типів, " +
            "а оператор === порівнює значення та їх типи.",

        execute: task3
    },

    {
        id: 4,

        title: "Завдання 4. Об'єкти та Object.freeze()",

        description:
            "Перевірити можливість зміни властивостей " +
            "об'єкта, оголошеного через const, та зробити " +
            "його незмінним за допомогою Object.freeze().",

        explanation:
            "Ключове слово const забороняє повторне " +
            "присвоєння змінної, але дозволяє змінювати " +
            "властивості об'єкта. Метод Object.freeze() " +
            "забороняє зміну, додавання та видалення " +
            "власних властивостей об'єкта. У строгому режимі " +
            "такі операції викликають TypeError. " +
            "Заморожування є поверхневим.",

        execute: task4
    },

    {
        id: 5,

        title: "Завдання 5. Визначення типів даних",

        description:
            "Реалізувати функцію checkType(value), " +
            "яка визначає тип переданого значення.",

        explanation:
            "Оператор typeof повертає рядок із назвою " +
            "типу переданого значення. Для чисел він " +
            "повертає number, для рядків — string, " +
            "для логічних значень — boolean. Значення " +
            "null повертає object через історичну " +
            "особливість JavaScript. Масиви також мають " +
            "тип object, а функції — function.",

        execute: task5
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

const taskCode = document.getElementById("taskCode");

const taskOutput = document.getElementById("taskOutput");

const taskExplanation = document.getElementById(
    "taskExplanation"
);

const taskButtons = document.querySelectorAll(".task");

const runAllButton = document.getElementById("runAll");

const repeatButton = document.getElementById("repeatTask");

const closeButton = document.getElementById("closeTask");

let currentTask = null;


// ==========================================
// ФОРМАТУВАННЯ РЕЗУЛЬТАТІВ
// ==========================================

function formatValue(value) {

    if (typeof value === "string") {
        return value;
    }

    if (typeof value === "bigint") {
        return value.toString() + "n";
    }

    if (typeof value === "symbol") {
        return value.toString();
    }

    if (value !== null && typeof value === "object") {
        return JSON.stringify(value, null, 2);
    }

    return String(value);

}


// ==========================================
// ВИКОНАННЯ ЗАВДАННЯ
// ==========================================

function executeTask(task) {

    const results = [];

    function log(...values) {

        console.log(...values);

        const line = values.map(formatValue).join(" ");

        results.push(line);

    }

    console.group(task.title);

    try {

        task.execute(log);

    } catch (error) {

        log(error.name + ": " + error.message);

    } finally {

        console.groupEnd();

    }

    return results.join("\n");

}


// ==========================================
// ОТРИМАННЯ КОДУ ЗАВДАННЯ
// ==========================================

function getTaskCode(task) {

    const source = task.execute.toString();

    const body = source.slice(
        source.indexOf("{") + 1,
        source.lastIndexOf("}")
    );

    return body
        .replace(/log\(/g, "console.log(")
        .replace(/^ {4}/gm, "")
        .trim();

}


// ==========================================
// ВІДКРИТТЯ ОКРЕМОГО ЗАВДАННЯ
// ==========================================

function openTask(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) {
        return;
    }

    currentTask = id;

    taskTitle.textContent = task.title;

    taskDescription.textContent = task.description;

    taskCode.textContent = getTaskCode(task);

    taskOutput.textContent = executeTask(task);

    taskExplanation.textContent = task.explanation;

    resultPanel.classList.add("visible");

    taskButtons.forEach(button => {

        const buttonId = Number(button.dataset.task);

        button.classList.toggle(
            "active",
            buttonId === id
        );

    });

    resultPanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ==========================================
// ВИКОНАННЯ ВСІХ ЗАВДАНЬ
// ==========================================

function runAllTasks(showPanel = true) {

    currentTask = "all";

    console.clear();

    console.log("ЛАБОРАТОРНА РОБОТА №9");
    console.log("Виконав: Мартинець Олег");
    console.log("Група: МТ-41");

    const allCodes = [];
    const allResults = [];
    const allExplanations = [];

    tasks.forEach(task => {

        allCodes.push(
            "// " + task.title +
            "\n\n" +
            getTaskCode(task)
        );

        allResults.push(
            task.title +
            "\n" +
            executeTask(task)
        );

        allExplanations.push(
            task.title + ": " + task.explanation
        );

    });

    console.log("Усі п'ять завдань виконано.");

    if (showPanel) {

        taskTitle.textContent =
            "Результати всіх п'яти завдань";

        taskDescription.textContent =
            "Послідовне виконання всіх завдань " +
            "лабораторної роботи №9.";

        taskCode.textContent =
            allCodes.join("\n\n");

        taskOutput.textContent =
            allResults.join("\n\n");

        taskExplanation.textContent =
            allExplanations.join("\n\n");

        taskExplanation.style.whiteSpace = "pre-line";

        resultPanel.classList.add("visible");

        taskButtons.forEach(button => {

            button.classList.remove("active");

        });

        resultPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


// ==========================================
// ОБРОБНИКИ НАТИСКАННЯ КНОПОК
// ==========================================

taskButtons.forEach(button => {

    button.addEventListener("click", function () {

        const id = Number(this.dataset.task);

        openTask(id);

    });

});


runAllButton.addEventListener("click", function () {

    runAllTasks(true);

});


repeatButton.addEventListener("click", function () {

    if (currentTask === "all") {

        runAllTasks(true);

    } else if (currentTask !== null) {

        openTask(currentTask);

    }

});


closeButton.addEventListener("click", function () {

    resultPanel.classList.remove("visible");

    currentTask = null;

    taskButtons.forEach(button => {

        button.classList.remove("active");

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// Автоматичне виконання в консолі
// після завантаження вебсторінки.

runAllTasks(false);