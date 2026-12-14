"use strict";

/*
    Лабораторна робота №9
    Ініціалізація змінних.
    Робота з JavaScript в консолі браузера.

    Виконав: Мартинець Олег
    Група: МТ-41
*/


// ========================================
// Завдання 1. Механізм hoisting
// ========================================

function task1() {

    console.log("Завдання 1. Механізм hoisting");

    console.log(a);
    // Результат: undefined.
    // Змінна var піднімається, але значення
    // ще не присвоєно.

    var a = 10;

    try {
        console.log(b);
        // Результат: ReferenceError.
        // Змінна let недоступна до ініціалізації.
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }

    let b = 20;

    try {
        console.log(c);
        // Результат: ReferenceError.
        // Змінна const недоступна до ініціалізації.
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }

    const c = 30;

    console.log("a =", a);
    console.log("b =", b);
    console.log("c =", c);

    // Після ініціалізації всі змінні доступні.
    // a = 10, b = 20, c = 30.

}


// ========================================
// Завдання 2. Область видимості
// ========================================

function testScope() {

    console.log("Завдання 2. Область видимості");

    if (true) {

        var x = 5;
        let y = 10;
        const z = 15;

    }

    console.log(x);
    // Результат: 5.
    // var має функціональну область видимості.

    try {
        console.log(y);
        // Результат: ReferenceError.
        // let доступна лише всередині блоку if.
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }

    try {
        console.log(z);
        // Результат: ReferenceError.
        // const доступна лише всередині блоку if.
    } catch (error) {
        console.log(error.name + ": " + error.message);
    }

}


// ========================================
// Завдання 3. Приведення типів
// ========================================

function task3() {

    console.log("Завдання 3. Приведення типів");

    console.log(5 + "5");
    // Результат: "55".
    // Число перетворюється на рядок.

    console.log("5" - 2);
    // Результат: 3.
    // Рядок перетворюється на число.

    console.log(true + false);
    // Результат: 1.
    // true = 1, false = 0.

    console.log(null + 1);
    // Результат: 1.
    // null перетворюється на 0.

    console.log(undefined + 1);
    // Результат: NaN.
    // undefined при числовому перетворенні дає NaN.

    console.log(0 == false);
    // Результат: true.
    // Нестроге порівняння приводить типи.

    console.log(0 === false);
    // Результат: false.
    // Строге порівняння враховує типи даних.

}


// ========================================
// Завдання 4. Робота з об'єктами
// ========================================

function task4() {

    console.log("Завдання 4. Робота з об'єктами");

    const person = {
        name: "John",
        age: 30
    };

    console.log("Початковий об'єкт:", { ...person });

    person.age = 31;
    person.city = "New York";

    console.log("Змінений об'єкт:", { ...person });

    /*
        Результат:
        {
            name: "John",
            age: 31,
            city: "New York"
        }

        const дозволяє змінювати властивості
        об'єкта, але забороняє повторне
        присвоєння змінної.
    */

    try {

        person = {
            name: "Alice",
            age: 25
        };

        // Результат: TypeError.
        // Повторне присвоєння const заборонено.

    } catch (error) {

        console.log(error.name + ": " + error.message);

    }

    // Робимо об'єкт незмінним.

    Object.freeze(person);

    console.log("Об'єкт заморожено:", Object.isFrozen(person));
    // Результат: true.

    try {

        person.age = 40;

        // Результат: TypeError.
        // Заморожений об'єкт не можна змінювати.

    } catch (error) {

        console.log(error.name + ": " + error.message);

    }

    try {

        person.country = "USA";

        // Результат: TypeError.
        // Не можна додавати нові властивості.

    } catch (error) {

        console.log(error.name + ": " + error.message);

    }

    try {

        delete person.city;

        // Результат: TypeError.
        // Не можна видаляти властивості.

    } catch (error) {

        console.log(error.name + ": " + error.message);

    }

    console.log("Кінцевий об'єкт:", { ...person });

    /*
        Результат:
        {
            name: "John",
            age: 31,
            city: "New York"
        }

        Властивості об'єкта залишилися незмінними.
    */

}


// ========================================
// Завдання 5. Визначення типів даних
// ========================================

function checkType(value) {

    return typeof value;

}

function task5() {

    console.log("Завдання 5. Визначення типів даних");

    console.log(checkType(10));
    // Результат: number.

    console.log(checkType("Hello"));
    // Результат: string.

    console.log(checkType(null));
    // Результат: object.

    console.log(checkType(true));
    // Результат: boolean.

    console.log(checkType(undefined));
    // Результат: undefined.

    console.log(checkType(Symbol("id")));
    // Результат: symbol.

    console.log(checkType(9007199254740993n));
    // Результат: bigint.

    console.log(checkType({ name: "Олег" }));
    // Результат: object.

    console.log(checkType([1, 2, 3]));
    // Результат: object.

    console.log(checkType(function () {}));
    // Результат: function.

}


// ========================================
// Виконання всіх завдань
// ========================================

function runAllTasks() {

    console.clear();

    console.log("================================");
    console.log("Лабораторна робота №9");
    console.log("Мартинець Олег");
    console.log("Група: МТ-41");
    console.log("================================");

    console.log(" ");

    task1();

    console.log("--------------------------------");

    testScope();

    console.log("--------------------------------");

    task3();

    console.log("--------------------------------");

    task4();

    console.log("--------------------------------");

    task5();

    console.log("================================");
    console.log("Усі завдання виконано.");
    console.log("Мартинець Олег — МТ-41");
    console.log("================================");

}


// Автоматичне виконання всіх завдань.

runAllTasks();