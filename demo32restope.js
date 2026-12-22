//Frist type of Page Object Model
//Array

//Rest Operators
/**const scores = [99, 87, 76, 65, 54];
const [top, second, ...others] = scores;
console.log("Top:", top);
console.log("Second:", second);
console.log("Others:", others); 


let a = 5, b = 10;
[a, b] = [b, a];
console.log("a =", a, "b =", b);


const matrix = [1, [2, 3], 4];
const [one, [two, three], four] = matrix;   //Nested Array
console.log(one, two, three, four);



// Second type of page object array
//object destructuring
const student = { name: "Priya", age: 20, city: "Chennai",Depart : "Computer" };
const { name, city, age, Depart } = student;
console.log(name);
console.log(age);
console.log(city);
console.log(Depart);
**/

const book = { title: "JS Guide", price: 499 };
const { title: bookTitle, price: cost } = book;
console.log(bookTitle);
console.log(cost);
// console.log(title); -> ReferenceError: title is not defined