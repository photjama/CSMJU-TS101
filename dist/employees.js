// 2. สร้างอาเรย์ employees อย่างน้อย 3 คน
var employees = [
    { id: 1, name: "Alice", position: "Developer", salary: 35000 },
    { id: 2, name: "Bob", position: "Designer", salary: 30000 },
    { id: 3, name: "Charlie", position: "Manager", salary: 45000 },
];
// 3. เขียนฟังก์ชันค้นหาพนักงานตามชื่อ
function findEmployeeByName(name) {
    var q = name.trim().toLowerCase();
    return employees.find(function (emp) { return emp.name.toLowerCase() === q; });
}
// ----------------------
// การทดสอบใช้งาน
// ----------------------
// แสดงข้อมูลพนักงานทั้งหมด
console.log("ข้อมูลพนักงานทั้งหมด:");
employees.forEach(function (emp) {
    console.log("ID: ".concat(emp.id, ", \u0E0A\u0E37\u0E48\u0E2D: ").concat(emp.name, ", \u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07: ").concat(emp.position, ", \u0E40\u0E07\u0E34\u0E19\u0E40\u0E14\u0E37\u0E2D\u0E19: ").concat(emp.salary, " \u0E1A\u0E32\u0E17"));
});
// ค้นหาพนักงาน
var searchName = "Bob";
var foundEmployee = findEmployeeByName(searchName);
console.log("\n\u0E1C\u0E25\u0E01\u0E32\u0E23\u0E04\u0E49\u0E19\u0E2B\u0E32\u0E0A\u0E37\u0E48\u0E2D \"".concat(searchName, "\":"));
if (foundEmployee) {
    console.log("\u0E1E\u0E1A -> ID: ".concat(foundEmployee.id, ", \u0E0A\u0E37\u0E48\u0E2D: ").concat(foundEmployee.name, ", \u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07: ").concat(foundEmployee.position, ", \u0E40\u0E07\u0E34\u0E19\u0E40\u0E14\u0E37\u0E2D\u0E19: ").concat(foundEmployee.salary, " \u0E1A\u0E32\u0E17"));
}
else {
    console.log("ไม่พบพนักงานที่ค้นหา");
}
