"use strict";

/*
    Практична робота №4

    Робота з об'єктами в JavaScript.
    Прототипне наслідування.

    Варіант №1
    Система управління курсами.

    Виконав: Мартинець Олег
    Група: МТ-41
    Порядковий номер: 17
*/


// ============================================
// БАЗОВИЙ КОНСТРУКТОР PERSON
// ============================================

function Person(name) {

    this.name = name;

    this.courses = [];

}


// Спільний метод отримання імені.

Person.prototype.getName = function () {

    return this.name;

};


// Спільний метод додавання курсу.

Person.prototype.addCourse = function (course) {

    if (!(course instanceof Course)) {

        console.log("Помилка: неправильний об'єкт курсу.");

        return;

    }

    if (!this.courses.includes(course)) {

        this.courses.push(course);

        console.log(
            this.name + ": додано курс " + course.title
        );

    } else {

        console.log(
            this.name + ": цей курс вже додано."
        );

    }

};


// Спільний метод перегляду курсів.

Person.prototype.viewCourses = function () {

    console.log("Список курсів: " + this.name);

    if (this.courses.length === 0) {

        console.log("Список курсів порожній.");

        return;

    }

    this.courses.forEach(function (course, index) {

        console.log(
            (index + 1) + ". " + course.title
        );

    });

};


// ============================================
// ЗАВДАННЯ 1. КОНСТРУКТОР COURSE
// ============================================

function Course(title) {

    this.title = title;

    this.students = [];

}


// Метод додавання студента до курсу.

Course.prototype.addStudent = function (student) {

    if (!(student instanceof Student)) {

        console.log("Помилка: неправильний об'єкт студента.");

        return;

    }

    if (!this.students.includes(student)) {

        this.students.push(student);

        console.log(
            "Студента " + student.name +
            " додано до курсу " + this.title
        );

        // Додаємо курс до списку курсів студента.

        student.addCourse(this);

    } else {

        console.log(
            "Студент " + student.name +
            " вже записаний на цей курс."
        );

    }

};


// Метод перегляду студентів курсу.

Course.prototype.viewStudents = function () {

    console.log("Курс: " + this.title);

    if (this.students.length === 0) {

        console.log("На курсі немає студентів.");

        return;

    }

    console.log("Список студентів:");

    this.students.forEach(function (student, index) {

        console.log(
            (index + 1) + ". " + student.getName()
        );

    });

};


// Метод отримання кількості студентів.

Course.prototype.getStudentCount = function () {

    return this.students.length;

};


// Метод виведення інформації про курс.

Course.prototype.getInfo = function () {

    console.log("Назва курсу: " + this.title);

    console.log(
        "Кількість студентів: " + this.getStudentCount()
    );

};


// ============================================
// ЗАВДАННЯ 2. КОНСТРУКТОР TEACHER
// ============================================

function Teacher(name) {

    Person.call(this, name);

}


// Прототипне наслідування від Person.

Teacher.prototype = Object.create(Person.prototype);

Teacher.prototype.constructor = Teacher;


// Метод виведення інформації про викладача.

Teacher.prototype.getInfo = function () {

    console.log("Викладач: " + this.getName());

    console.log(
        "Кількість курсів: " + this.courses.length
    );

    this.viewCourses();

};


/*
    Методи addCourse(), viewCourses() та getName()
    успадковуються від Person.prototype.
*/


// ============================================
// ЗАВДАННЯ 3. КОНСТРУКТОР STUDENT
// ============================================

function Student(name) {

    Person.call(this, name);

}


// Прототипне наслідування від Person.

Student.prototype = Object.create(Person.prototype);

Student.prototype.constructor = Student;


// Метод виведення інформації про студента.

Student.prototype.getInfo = function () {

    console.log("Студент: " + this.getName());

    console.log(
        "Кількість курсів: " + this.courses.length
    );

    this.viewCourses();

};


// ============================================
// СТВОРЕННЯ ТЕСТОВИХ ОБ'ЄКТІВ
// ============================================


// Створення курсів.

const course1 = new Course(
    "Програмування в Internet"
);

const course2 = new Course(
    "Комп'ютерні мережі"
);

const course3 = new Course(
    "Основи JavaScript"
);


// Створення викладачів.

const teacher1 = new Teacher("Ігор Тупичак");

const teacher2 = new Teacher("Олександр Петренко");


// Створення студентів.

const student1 = new Student("Мартинець Олег");

const student2 = new Student("Сас Олег");

const student3 = new Student("Іван Коваль");


// ============================================
// ПЕРЕВІРКА РОБОТИ ПРОГРАМИ
// ============================================

console.log("======================================");
console.log("ПРАКТИЧНА РОБОТА №4");
console.log("Система управління курсами");
console.log("Варіант №1");
console.log("Виконав: Мартинець Олег");
console.log("Група: МТ-41");
console.log("======================================");


// ============================================
// ДОДАВАННЯ КУРСІВ ВИКЛАДАЧАМ
// ============================================

console.log("\nДОДАВАННЯ КУРСІВ ВИКЛАДАЧАМ");

teacher1.addCourse(course1);

teacher1.addCourse(course3);

teacher2.addCourse(course2);


// ============================================
// ДОДАВАННЯ СТУДЕНТІВ ДО КУРСІВ
// ============================================

console.log("\nДОДАВАННЯ СТУДЕНТІВ ДО КУРСІВ");

course1.addStudent(student1);

course1.addStudent(student2);

course1.addStudent(student3);

course2.addStudent(student1);

course2.addStudent(student2);

course3.addStudent(student1);

course3.addStudent(student3);


// ============================================
// ПЕРЕГЛЯД СПИСКІВ СТУДЕНТІВ
// ============================================

console.log("\nСПИСКИ СТУДЕНТІВ");

console.log("--------------------------------------");

course1.viewStudents();

console.log("--------------------------------------");

course2.viewStudents();

console.log("--------------------------------------");

course3.viewStudents();


// ============================================
// ПЕРЕГЛЯД КУРСІВ ВИКЛАДАЧІВ
// ============================================

console.log("\nІНФОРМАЦІЯ ПРО ВИКЛАДАЧІВ");

console.log("--------------------------------------");

teacher1.getInfo();

console.log("--------------------------------------");

teacher2.getInfo();


// ============================================
// ПЕРЕГЛЯД КУРСІВ СТУДЕНТІВ
// ============================================

console.log("\nІНФОРМАЦІЯ ПРО СТУДЕНТІВ");

console.log("--------------------------------------");

student1.getInfo();

console.log("--------------------------------------");

student2.getInfo();

console.log("--------------------------------------");

student3.getInfo();


// ============================================
// ІНФОРМАЦІЯ ПРО КУРСИ
// ============================================

console.log("\nІНФОРМАЦІЯ ПРО КУРСИ");

console.log("--------------------------------------");

course1.getInfo();

console.log("--------------------------------------");

course2.getInfo();

console.log("--------------------------------------");

course3.getInfo();


// ============================================
// ПЕРЕВІРКА ПОВТОРНОГО ДОДАВАННЯ
// ============================================

console.log("\nПЕРЕВІРКА ПОВТОРНОГО ДОДАВАННЯ");

course1.addStudent(student1);

teacher1.addCourse(course1);


// ============================================
// ЗАВДАННЯ 4. ПЕРЕВІРКА НАСЛІДУВАННЯ
// ============================================

console.log("\nПРОТОТИПНЕ НАСЛІДУВАННЯ");

console.log(
    "Teacher наслідує Person:",
    teacher1 instanceof Person
);

// Результат: true.


console.log(
    "Student наслідує Person:",
    student1 instanceof Person
);

// Результат: true.


console.log(
    "teacher1 є об'єктом Teacher:",
    teacher1 instanceof Teacher
);

// Результат: true.


console.log(
    "student1 є об'єктом Student:",
    student1 instanceof Student
);

// Результат: true.


console.log(
    "course1 є об'єктом Course:",
    course1 instanceof Course
);

// Результат: true.


console.log(
    "Прототип Teacher:",
    Object.getPrototypeOf(Teacher.prototype)
);


console.log(
    "Прототип Student:",
    Object.getPrototypeOf(Student.prototype)
);


console.log(
    "Teacher та Student використовують спільний метод:",
    teacher1.viewCourses === student1.viewCourses
);

// Результат: true.


console.log(
    "Teacher та Student успадковують метод addCourse:",
    teacher1.addCourse === student1.addCourse
);

// Результат: true.


console.log(
    "Teacher та Student мають окремі списки курсів:",
    teacher1.courses !== student1.courses
);

// Результат: true.


// ============================================
// ЗАГАЛЬНА ТАБЛИЦЯ КУРСІВ
// ============================================

console.log("\nЗАГАЛЬНА ТАБЛИЦЯ КУРСІВ");

console.table([

    {
        "Назва курсу": course1.title,
        "Кількість студентів": course1.getStudentCount()
    },

    {
        "Назва курсу": course2.title,
        "Кількість студентів": course2.getStudentCount()
    },

    {
        "Назва курсу": course3.title,
        "Кількість студентів": course3.getStudentCount()
    }

]);


// ============================================
// ЗАГАЛЬНА ТАБЛИЦЯ СТУДЕНТІВ
// ============================================

console.log("\nЗАГАЛЬНА ТАБЛИЦЯ СТУДЕНТІВ");

console.table([

    {
        "Студент": student1.name,
        "Кількість курсів": student1.courses.length
    },

    {
        "Студент": student2.name,
        "Кількість курсів": student2.courses.length
    },

    {
        "Студент": student3.name,
        "Кількість курсів": student3.courses.length
    }

]);


// ============================================
// ЗАВЕРШЕННЯ РОБОТИ
// ============================================

console.log("======================================");
console.log("Усі завдання успішно виконано.");
console.log("Мартинець Олег — МТ-41");
console.log("Практична робота №4");
console.log("======================================");