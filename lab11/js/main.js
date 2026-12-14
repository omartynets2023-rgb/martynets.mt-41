"use strict";

/*
    Лабораторна робота №11

    Робота з функціями та функціональними
    виразами у JavaScript.

    Виконав: Мартинець Олег
    Група: МТ-41
    Порядковий номер: 17
    Варіант: 1
*/


// ============================================
// ЗАВДАННЯ 1. Іменована функція calculateSum(n)
// ============================================

// Функція обчислює суму чисел від 1 до n.

function calculateSum(n) {

    if (!Number.isInteger(n) || n < 1) {

        return "Помилка: введіть додатне ціле число.";

    }

    let sum = 0;

    for (let i = 1; i <= n; i++) {

        sum += i;

    }

    return sum;

}


function task1() {

    console.log("Завдання 1. Сума чисел від 1 до n");

    console.log("calculateSum(5) =", calculateSum(5));
    // Результат: 15.
    // 1 + 2 + 3 + 4 + 5 = 15.

    console.log("calculateSum(10) =", calculateSum(10));
    // Результат: 55.

    console.log("calculateSum(17) =", calculateSum(17));
    // Результат: 153.

    /*
        Функція calculateSum є іменованою функцією.
        Для обчислення суми використовується цикл for.
        На кожній ітерації до змінної sum
        додається поточне значення i.
    */

}


// ============================================
// ЗАВДАННЯ 2. Функціональний вираз multiply
// ============================================

// Функціональний вираз множить два числа.

const multiply = function (a, b) {

    return a * b;

};


function task2() {

    console.log("Завдання 2. Функціональний вираз");

    console.log("multiply(5, 3) =", multiply(5, 3));
    // Результат: 15.

    console.log("multiply(7, 4) =", multiply(7, 4));
    // Результат: 28.

    console.log("multiply(17, 2) =", multiply(17, 2));
    // Результат: 34.

    /*
        Функція створена за допомогою
        функціонального виразу.

        Вона зберігається у змінній multiply,
        приймає два аргументи та повертає
        результат їх множення.
    */

}


// ============================================
// ЗАВДАННЯ 3. Стрілкова функція power(a, b)
// ============================================

// Функція підносить число a до степеня b.

const power = (a, b) => a ** b;


function task3() {

    console.log("Завдання 3. Стрілкова функція");

    console.log("power(2, 3) =", power(2, 3));
    // Результат: 8.

    console.log("power(5, 2) =", power(5, 2));
    // Результат: 25.

    console.log("power(3, 4) =", power(3, 4));
    // Результат: 81.

    console.log("power(17, 2) =", power(17, 2));
    // Результат: 289.

    /*
        Стрілкова функція має скорочений синтаксис.

        Оператор ** використовується для
        піднесення числа до степеня.

        Якщо функція містить один вираз,
        ключове слово return можна не записувати.
    */

}


// ============================================
// ЗАВДАННЯ 4. Рекурсивна функція harmonicSeries
// ============================================

/*
    Формула гармонічного ряду:

    H(n) = 1 + 1/2 + 1/3 + ... + 1/n
*/

function harmonicSeries(n) {

    if (!Number.isInteger(n) || n < 1 || n > 1000) {

        return NaN;

    }

    // Базовий випадок рекурсії.

    if (n === 1) {

        return 1;

    }

    // Рекурсивний виклик функції.

    return harmonicSeries(n - 1) + 1 / n;

}


function task4() {

    console.log("Завдання 4. Рекурсивна функція");

    console.log(
        "harmonicSeries(1) =",
        harmonicSeries(1)
    );
    // Результат: 1.

    console.log(
        "harmonicSeries(3) =",
        harmonicSeries(3).toFixed(6)
    );
    // Результат: 1.833333.

    console.log(
        "harmonicSeries(5) =",
        harmonicSeries(5).toFixed(6)
    );
    // Результат: 2.283333.

    console.log(
        "harmonicSeries(10) =",
        harmonicSeries(10).toFixed(6)
    );
    // Результат: 2.928968.

    console.log(
        "harmonicSeries(17) =",
        harmonicSeries(17).toFixed(6)
    );
    // Результат: 3.439553.

    /*
        Рекурсія — це виклик функцією самої себе.

        Функція harmonicSeries викликає себе
        зі зменшеним на одиницю аргументом.

        Базовий випадок n === 1
        завершує рекурсивні виклики.

        Метод toFixed(6) використовується
        для виведення шести знаків після коми.
    */

}


// ============================================
// ЗАВДАННЯ 5. Функція-замикання createMultiplier
// ============================================

function createMultiplier(multiplier) {

    return function (number) {

        return number * multiplier;

    };

}


function task5() {

    console.log("Завдання 5. Функція-замикання");

    const double = createMultiplier(2);

    const triple = createMultiplier(3);

    const multiplyByFive = createMultiplier(5);

    const multiplyBySeventeen = createMultiplier(17);


    console.log("double(5) =", double(5));
    // Результат: 10.

    console.log("triple(5) =", triple(5));
    // Результат: 15.

    console.log("multiplyByFive(4) =", multiplyByFive(4));
    // Результат: 20.

    console.log(
        "multiplyBySeventeen(3) =",
        multiplyBySeventeen(3)
    );
    // Результат: 51.

    /*
        Функція createMultiplier повертає
        іншу функцію.

        Вкладена функція зберігає доступ
        до параметра multiplier навіть після
        завершення виконання зовнішньої функції.

        Такий механізм називається замиканням.
    */

}


// ============================================
// ЗАВДАННЯ 6*. Колбек-функція processSet
// ============================================

// Функція застосовує колбек до елементів Set.

function processSet(set, callback) {

    set.forEach(element => {

        callback(element);

    });

}


function task6() {

    console.log("Завдання 6*. Колбек-функція");

    const numbers = new Set([1, 2, 3, 4, 5]);


    console.log("Початкова множина:", numbers);


    // Приклад 1. Виведення елементів множини.

    console.log("Елементи множини:");

    processSet(numbers, function (element) {

        console.log(element);

    });

    // Результат: 1, 2, 3, 4, 5.


    // Приклад 2. Множення кожного елемента на 2.

    console.log("Подвоєні елементи:");

    processSet(numbers, element => {

        console.log(element * 2);

    });

    // Результат: 2, 4, 6, 8, 10.


    // Приклад 3. Піднесення до квадрату.

    console.log("Квадрати елементів:");

    processSet(numbers, element => {

        console.log(element ** 2);

    });

    // Результат: 1, 4, 9, 16, 25.


    // Приклад 4. Обчислення суми елементів.

    let sum = 0;

    processSet(numbers, element => {

        sum += element;

    });

    console.log("Сума елементів множини:", sum);
    // Результат: 15.


    // Приклад 5. Створення нової множини.

    const resultSet = new Set();

    processSet(numbers, element => {

        resultSet.add(element * 3);

    });

    console.log("Нова множина:", resultSet);
    // Результат: Set(5) {3, 6, 9, 12, 15}.

    /*
        Колбек — це функція, яка передається
        іншій функції як аргумент.

        Метод forEach перебирає всі елементи
        множини Set та викликає callback
        для кожного елемента.

        Set зберігає лише унікальні значення.
    */

}


// ============================================
// ВИКОНАННЯ ВСІХ ЗАВДАНЬ
// ============================================

function runAllTasks() {

    console.clear();

    console.log("======================================");
    console.log("ЛАБОРАТОРНА РОБОТА №11");
    console.log("Робота з функціями у JavaScript");
    console.log("Виконав: Мартинець Олег");
    console.log("Група: МТ-41");
    console.log("Порядковий номер: 17");
    console.log("Варіант: 1");
    console.log("======================================");


    console.log("--------------------------------------");

    task1();


    console.log("--------------------------------------");

    task2();


    console.log("--------------------------------------");

    task3();


    console.log("--------------------------------------");

    task4();


    console.log("--------------------------------------");

    task5();


    console.log("--------------------------------------");

    task6();


    console.log("======================================");
    console.log("Усі шість завдань виконано.");
    console.log("Мартинець Олег — МТ-41");
    console.log("======================================");

}


// Автоматичне виконання після завантаження сторінки.

runAllTasks();