//Without destructuring
const colors = ["red", "green", "blue","orange"];
const first = colors[0];
const second = colors[1];
//const third = colors[2];
const fourth = colors[3];
console.log(first, second);
// With destructuring
const [c1, c4] = colors;
console.log(c4)