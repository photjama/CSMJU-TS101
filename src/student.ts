// Student.ts
import { Course } from "./course";

export class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string, courses: Course[] = []) {
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }

    // เพิ่มรายวิชาใหม่
    addCourse(subject: string, grade: number): void {
        this.courses.push(new Course(subject, grade));
    }

    // คำนวณเกรดเฉลี่ย
    getAverage(): number {
        if (this.courses.length === 0) return 0;
        const total = this.courses.reduce((sum, c) => sum + c.grade, 0);
        return total / this.courses.length;
    }

    // แสดงผลข้อมูลนักศึกษา
    displayInfo(): void {
        console.log(`รหัส: ${this.studentID}, ชื่อ: ${this.name}`);
        this.courses.forEach(c => {
            console.log(`   วิชา: ${c.subject}, เกรด: ${c.grade}`);
        });
        console.log(`   เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}\n`);
    }
}

