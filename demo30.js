class Person {
constructor(name) {
this.name = name;
}
}
class Teacher extends Person {
constructor(name, subject) {
super(name); 
this.subject = subject;
}
details() {
console.log(this.name, this.subject);
}
}
const t1 = new Teacher("Samir", "JavaScript");
t1.details();