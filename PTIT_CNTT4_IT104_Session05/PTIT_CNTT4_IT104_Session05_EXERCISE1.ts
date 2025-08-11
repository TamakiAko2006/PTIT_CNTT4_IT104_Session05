class Vehicle {
  name: string;
  year: number;
  company: string;

  constructor(name: string, year: number, company: string) {
    this.name = name;
    this.year = year;
    this.company = company;
  }

  printInfo(): void {
    console.log(`Tên xe: ${this.name}`);
    console.log(`Năm sản xuất: ${this.year}`);
    console.log(`Hãng: ${this.company}`);
    console.log('-------------------------');
  }
}

const vehicle1 = new Vehicle("Civic", 2020, "Honda");
const vehicle2 = new Vehicle("Model S", 2022, "Tesla");

vehicle1.printInfo();
vehicle2.printInfo();
