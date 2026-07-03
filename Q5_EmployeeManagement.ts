interface Employee {
    employeeId: number;
    name: string;
    department: string;
    salary: number;
    experienceYears: number;
}

// Store five employees
const employees: Employee[] = [
    { employeeId: 501, name: "Sarah Malik", department: "HR", salary: 75000, experienceYears: 3 },
    { employeeId: 502, name: "Muhammad Ali", department: "IT Support", salary: 95000, experienceYears: 6 },
    { employeeId: 503, name: "Faisal Qureshi", department: "Development", salary: 160000, experienceYears: 7 },
    { employeeId: 504, name: "Eman Yousuf", department: "Design", salary: 65000, experienceYears: 2 },
    { employeeId: 505, name: "Haris Raza", department: "Marketing", salary: 110000, experienceYears: 5.5 }
];

console.log("--- All Employee Details ---");
employees.forEach(e => {
    console.log(`ID: ${e.employeeId} | ${e.name} | Dept: ${e.department} | Salary: PKR ${e.salary} | Exp: ${e.experienceYears} Years`);
});

// Find the employee with the highest salary
console.log("\n--- Top Earner Employee ---");
let highestPaid = employees[0];
employees.forEach(e => {
    if (e.salary > highestPaid.salary) {
        highestPaid = e;
    }
});
console.log(`Highest Salary: ${highestPaid.name} earning PKR ${highestPaid.salary} in ${highestPaid.department}.`);

// Employees with more than 5 years of experience
console.log("\n--- Senior Staff (Experience > 5 Years) ---");
const seniorStaff = employees.filter(e => e.experienceYears > 5);
seniorStaff.forEach(e => {
    console.log(`${e.name} - ${e.experienceYears} years of expertise in ${e.department}.`);
});