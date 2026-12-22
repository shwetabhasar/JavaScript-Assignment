let employee = {
    id: 101,
    name: " Samir",
    department: "Manual Testing",
    salary: 30000
};

let updatedEmployee = {
    ...employee,
    department: "Automation Testing",
    salary: 45000
};

console.log("Original Employee:");
console.log(employee);

console.log("Updated Employee:");
console.log(updatedEmployee);