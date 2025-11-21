class Vehicle {
  constructor(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.mileage = 0;
  }

  drive(miles) {
    this.mileage += miles;
    return `Drove ${miles} miles`;
  }

  getAge() {
    return 2025 - this.year;
  }

  describe() {
    return `${this.year} ${this.make} ${this.model}`;
  }
}

class ElectricCar extends Vehicle {
  #currentCharge;

  constructor(make, model, year, batteryRange) {
    super(make, model, year);
    this.batteryRange = batteryRange;
    this.#currentCharge = batteryRange;
  }

  drive(miles) {
    if (miles > this.#currentCharge) {
      return `Not enough charge to drive ${miles} miles`;
    }
    this.#currentCharge -= miles;
    this.mileage += miles;
    return `Drove ${miles} miles on electric power`;
  }

  charge() {
    this.#currentCharge = this.batteryRange;
    return `Battery fully charged to ${this.batteryRange} miles`;
  }

  getCharge() {
    return this.#currentCharge;
  }
}

module.exports = { Vehicle, ElectricCar };