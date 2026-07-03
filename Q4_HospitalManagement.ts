interface Patient {
    patientId: number;
    name: string;
    disease: string;
    age: number;
    admitted: boolean;
}

// Store five patients
const patients: Patient[] = [
    { patientId: 201, name: "Sana Wali", disease: "Flu", age: 28, admitted: false },
    { patientId: 202, name: "Mustafa Jameel", disease: "Appendicitis", age: 45, admitted: true },
    { patientId: 203, name: "Kamil Shah", disease: "Fractured Arm", age: 19, admitted: true },
    { patientId: 204, name: "Raheel Uddin", disease: "Migraine", age: 34, admitted: false },
    { patientId: 205, name: "Nida Khan", disease: "Pneumonia", age: 60, admitted: true }
];

console.log("--- All Patients List ---");
patients.forEach(p => {
    console.log(`ID: ${p.patientId} | Name: ${p.name} | Disease: ${p.disease} | Admitted: ${p.admitted ? "Yes" : "No"}`);
});

console.log("\n--- Currently Admitted Patients ---");
const admittedPatients = patients.filter(p => p.admitted === true);
admittedPatients.forEach(p => {
    console.log(`Patient: ${p.name} is tracking recovery under ward supervision for ${p.disease}.`);
});