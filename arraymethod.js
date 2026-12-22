let students = [
    { name: "Rahul", marks: 80 },
    { name: "Amit", marks: 35 },
    { name: "Priya", marks: 90 },
    { name: "Sneha", marks: 30 },
    { name: "Raj", marks: 65 }
];

let passed = students.filter(student => student.marks >= 40);

console.log(passed);