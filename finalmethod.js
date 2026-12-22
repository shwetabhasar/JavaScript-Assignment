let employees = [
    { id: 101, name: "Rahul", salary: 25000 },
    { id: 102, name: "Amit", salary: 30000 },
    { id: 103, name: "Ajay", salary: 40000 }
];

let result = employees.find(emp => emp.name === "Ajay");

console.log(result);