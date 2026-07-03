interface GradeRecord {
    studentId: number;
    name: string;
    marks: number[]; // Array holding marks for 5 subjects
}

// Grade calculation utility based on criteria image
function calculateGrade(percentage: number): string {
    if (percentage >= 90 && percentage <= 100) return "A";
    if (percentage >= 80 && percentage < 90) return "B";
    if (percentage >= 70 && percentage < 80) return "C";
    if (percentage >= 60 && percentage < 70) return "D";
    return "F";
}

const studentPerformance: GradeRecord = {
    studentId: 786,
    name: "Mariam Shafi",
    marks: [85, 92, 78, 88, 91] // 5 subject marks
};

// Calculations
const totalMarksObtained = studentPerformance.marks.reduce((sum, current) => sum + current, 0);
const maxPossibleMarks = 500;
const computedPercentage = (totalMarksObtained / maxPossibleMarks) * 100;
const finalGrade = calculateGrade(computedPercentage);

// Display complete information
console.log("=== STUDENT REPORT CARD ===");
console.log(`Student ID: ${studentPerformance.studentId}`);
console.log(`Student Name: ${studentPerformance.name}`);
console.log(`Individual Subject Marks: [${studentPerformance.marks.join(", ")}]`);
console.log(`Total Score: ${totalMarksObtained} / ${maxPossibleMarks}`);
console.log(`Percentage: ${computedPercentage.toFixed(2)}%`);
console.log(`Assigned Final Grade: ${finalGrade}`);
console.log("===========================");