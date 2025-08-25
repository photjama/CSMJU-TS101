// main.ts
import { Student } from "./student";
import { Course } from "./course";

// สร้างข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา
const students: Student[] = [
    new Student(1, "Alice", [
        new Course("Math", 3.5),
        new Course("English", 3.0),
        new Course("Science", 4.0),
        new Course("History", 2.5)
    ]),
    new Student(2, "Bob", [
        new Course("Math", 2.5),
        new Course("English", 3.0),
        new Course("Science", 2.0),
        new Course("History", 3.5)
    ]),
    new Student(3, "Charlie", [
        new Course("Math", 4.0),
        new Course("English", 3.5),
        new Course("Science", 3.0),
        new Course("History", 4.0)
    ])
];

// --- แสดงผลข้อมูลนักศึกษาทุกคน (ก่อนเพิ่มวิชา) ---
console.log("=== ข้อมูลนักศึกษา ก่อนเพิ่มรายวิชา ===");
students.forEach(s => s.displayInfo());

// --- เพิ่มรายวิชาใหม่ให้แต่ละคน ---
students[0].addCourse("Programming", 3.5);
students[1].addCourse("Programming", 4.0);
students[2].addCourse("Programming", 3.0);

// --- แสดงผลข้อมูลนักศึกษาทุกคน (หลังเพิ่มวิชา) ---
console.log("=== ข้อมูลนักศึกษา หลังเพิ่มรายวิชา ===");
students.forEach(s => s.displayInfo());
