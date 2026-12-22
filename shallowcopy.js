
let employee1 = {
    name: "Sagar",
    age: 25,
    department: {
        name: "Testing",
        salary: 30000
    }
};

// Creating shallow copy
let employee2 = { ...employee1 };

console.log("Employee 1:", employee1);
console.log("Employee 2:", employee2);
