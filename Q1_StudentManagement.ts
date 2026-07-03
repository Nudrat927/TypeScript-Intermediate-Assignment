// Define the Student interface
interface Student {
    id: number;
    name: string;
    age: number;
    department: string;
    cgpa: number;
}

// Store students in an array
const students: Student[] = [
    { id: 101, name: "Ayesha Ahmed", age: 20, department: "Computer Science", cgpa: 3.8 },
    { id: 102, name: "Bilal Khan", age: 22, department: "Software Engineering", cgpa: 3.5 },
    { id: 103, name: "Zainab Fatima", age: 21, department: "Information Technology", cgpa: 3.95 },
    { id: 104, name: "Hamza Ali", age: 23, department: "Data Science", cgpa: 3.2 }
];

// Display all students
console.log("--- All Student Records ---");
students.forEach(student => {
    console.log(`ID: ${student.id} | Name: ${student.name} | Dept: ${student.department} | CGPA: ${student.cgpa}`);
});

// Display the student with the highest CGPA
console.log("\n--- Student with Highest CGPA ---");
let highestStudent = students[0];
for (let i = 1; i < students.length; i++) {
    if (students[i].cgpa > highestStudent.cgpa) {
        highestStudent = students[i];
    }
}
console.log(`Congratulations to ${highestStudent.name} (${highestStudent.department}) with a CGPA of ${highestStudent.cgpa}!`);