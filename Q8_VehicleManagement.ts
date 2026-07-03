class Vehicle {
    vehicleNumber: string;
    brand: string;
    model: string;
    fuelType: string;

    constructor(vNo: string, brand: string, model: string, fuelType: string) {
        this.vehicleNumber = vNo;
        this.brand = brand;
        this.model = model;
        this.fuelType = fuelType;
    }

    public displayDetails(): void {
        console.log(`Vehicle Info -> Reg No: ${this.vehicleNumber} | Brand: ${this.brand} | Model: ${this.model} | Fuel Type: ${this.fuelType}`);
    }

    public startEngine(): void {
        console.log(`The engine of ${this.brand} ${this.model} (${this.vehicleNumber}) has started smoothly.`);
    }

    public stopEngine(): void {
        console.log(`The engine of ${this.brand} ${this.model} has switched off.`);
    }
}

// Create at least three vehicle objects
const car1 = new Vehicle("KHI-1234", "Toyota", "Corolla", "Petrol");
const car2 = new Vehicle("RWP-5678", "Honda", "Civic", "CNG");
const car3 = new Vehicle("LHR-9012", "Suzuki", "Swift", "Hybrid");

console.log("--- Demonstrating Vehicle Operations ---");
car1.displayDetails();
car1.startEngine();
car1.stopEngine();

console.log("\n----------------------------------------");
car2.displayDetails();
car2.startEngine();

console.log("\n----------------------------------------");
car3.displayDetails();
car3.stopEngine();