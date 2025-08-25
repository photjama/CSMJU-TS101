"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
// Student.ts
var course_1 = require("./course");
var Student = /** @class */ (function () {
    function Student(studentID, name, courses) {
        if (courses === void 0) { courses = []; }
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }
    // เพิ่มรายวิชาใหม่
    Student.prototype.addCourse = function (subject, grade) {
        this.courses.push(new course_1.Course(subject, grade));
    };
    // คำนวณเกรดเฉลี่ย
    Student.prototype.getAverage = function () {
        if (this.courses.length === 0)
            return 0;
        var total = this.courses.reduce(function (sum, c) { return sum + c.grade; }, 0);
        return total / this.courses.length;
    };
    // แสดงผลข้อมูลนักศึกษา
    Student.prototype.displayInfo = function () {
        console.log("\u0E23\u0E2B\u0E31\u0E2A: ".concat(this.studentID, ", \u0E0A\u0E37\u0E48\u0E2D: ").concat(this.name));
        this.courses.forEach(function (c) {
            console.log("   \u0E27\u0E34\u0E0A\u0E32: ".concat(c.subject, ", \u0E40\u0E01\u0E23\u0E14: ").concat(c.grade));
        });
        console.log("   \u0E40\u0E01\u0E23\u0E14\u0E40\u0E09\u0E25\u0E35\u0E48\u0E22: ".concat(this.getAverage().toFixed(2), "\n"));
    };
    return Student;
}());
exports.Student = Student;
