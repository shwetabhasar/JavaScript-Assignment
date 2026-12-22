class Car {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    display() {
        console.log("Car Name: " + this.name);
        console.log("Car Price: " + this.price);
    }
}

// Creating objects
const vehicle1 = new Car("Swift", 500000);
const vehicle2 = new Car("Ertiga", 600000);

// Calling method
vehicle1.display();
vehicle2.display();