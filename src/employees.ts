// 1. ประกาศ Interface Employee
interface employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}

// 2. สร้างอาเรย์ Employees อย่างน้อย 3 คน
const Employees: employee[] = [
    { id: 1, name: "Alice", position: "Developer", salary: 35000 },
    { id: 2, name: "Bob", position: "Designer", salary: 30000 },
    { id: 3, name: "Charlie", position: "Manager", salary: 45000 },
];

// 3. เขียนฟังก์ชันค้นหาพนักงานตามชื่อ
function findEmployeeByName(name: string): employee | undefined {
    const q = name.trim().toLowerCase();
    return Employees.find(emp => emp.name.toLowerCase() === q);
}

// ----------------------
// การทดสอบใช้งาน
// ----------------------

// แสดงข้อมูลพนักงานทั้งหมด
console.log("ข้อมูลพนักงานทั้งหมด:");
Employees.forEach(emp => {
    console.log(`ID: ${emp.id}, ชื่อ: ${emp.name}, ตำแหน่ง: ${emp.position}, เงินเดือน: ${emp.salary} บาท`);
});

// ค้นหาพนักงาน
const searchName = "Bob";
const foundEmployee = findEmployeeByName(searchName);

console.log(`\nผลการค้นหาชื่อ "${searchName}":`);
if (foundEmployee) {
    console.log(`พบ -> ID: ${foundEmployee.id}, ชื่อ: ${foundEmployee.name}, ตำแหน่ง: ${foundEmployee.position}, เงินเดือน: ${foundEmployee.salary} บาท`);
} else {
    console.log("ไม่พบพนักงานที่ค้นหา");
}
