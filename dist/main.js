"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// main.ts
var student_1 = require("./student");
var course_1 = require("./course");
// สร้างข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา
var students = [
    new student_1.Student(1, "Alice", [
        new course_1.Course("Math", 3.5),
        new course_1.Course("English", 3.0),
        new course_1.Course("Science", 4.0),
        new course_1.Course("History", 2.5)
    ]),
    new student_1.Student(2, "Bob", [
        new course_1.Course("Math", 2.5),
        new course_1.Course("English", 3.0),
        new course_1.Course("Science", 2.0),
        new course_1.Course("History", 3.5)
    ]),
    new student_1.Student(3, "Charlie", [
        new course_1.Course("Math", 4.0),
        new course_1.Course("English", 3.5),
        new course_1.Course("Science", 3.0),
        new course_1.Course("History", 4.0)
    ])
];
// --- แสดงผลข้อมูลนักศึกษาทุกคน (ก่อนเพิ่มวิชา) ---
console.log("=== ข้อมูลนักศึกษา ก่อนเพิ่มรายวิชา ===");
students.forEach(function (s) { return s.displayInfo(); });
// --- เพิ่มรายวิชาใหม่ให้แต่ละคน ---
students[0].addCourse("Programming", 3.5);
students[1].addCourse("Programming", 4.0);
students[2].addCourse("Programming", 3.0);
// --- แสดงผลข้อมูลนักศึกษาทุกคน (หลังเพิ่มวิชา) ---
console.log("=== ข้อมูลนักศึกษา หลังเพิ่มรายวิชา ===");
students.forEach(function (s) { return s.displayInfo(); });
