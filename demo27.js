class Company {
constructor(name, place) {
this.name = name;
this.place = place;
}
display() {
console.log("Name: " + this.name);
console.log("Place: " + this.place);
}
}
const s1 = new Company("Capgimini", "Pune");
s1.display();