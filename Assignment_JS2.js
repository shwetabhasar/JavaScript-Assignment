class Vehicle {
  constructor(averageKmHr) {
    this.averageKmHr = averageKmHr;
  }
}

class Car extends Vehicle {
  constructor(averageKmHr, fuelType, seatingCapacity) {
    super(averageKmHr);
    this.fuelType = fuelType;
    this.seatingCapacity = seatingCapacity;
  }

  display() {
    console.log(
      `Car -> Average: ${this.averageKmHr} km/hr | Fuel: ${this.fuelType} | Seats: ${this.seatingCapacity}`
    );
  }
}

class Bike extends Vehicle {
  constructor(averageKmHr, brand, engineCapacity) {
    super(averageKmHr);
    this.brand = brand;
    this.engineCapacity = engineCapacity;
  }

  display() {
    console.log(
      `Bike -> Average: ${this.averageKmHr} km/hr | Brand: ${this.brand} | Engine: ${this.engineCapacity}`
    );
  }
}

class Showroom {
  constructor() {
    this.cars = [];
    this.bikes = [];
  }

  addCar(car) {
    this.cars.push(car);
  }

  addBike(bike) {
    this.bikes.push(bike);
  }

  showByType(type) {
    if (type.toLowerCase() === "car") {
      console.log("--- Cars ---");
      this.cars.forEach((car) => car.display());
    } else if (type.toLowerCase() === "bike") {
      console.log("--- Bikes ---");
      this.bikes.forEach((bike) => bike.display());
    }
  }
}

const showroom = new Showroom();

showroom.addCar(new Car(60, "Petrol", 5));
showroom.addCar(new Car(75, "Diesel", 7));
showroom.addBike(new Bike(50, "Honda", "125cc"));
showroom.addBike(new Bike(65, "Bajaj", "200cc"));

showroom.showByType("car");
showroom.showByType("bike");