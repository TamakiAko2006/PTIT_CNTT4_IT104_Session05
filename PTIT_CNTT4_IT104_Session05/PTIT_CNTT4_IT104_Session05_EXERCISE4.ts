class Vehicle{
    public name: string;
    protected year: number;
    private company: string;
    readonly id : number;

    constructor(name: string, year: number, company: string) {
      this.name = name;
      this.year = year;
      this.company = company;
      this.id = 1;
    }

    printInfo(): void {
      console.log(`Tên xe: ${this.name}`);
      console.log(`Năm sản xuất: ${this.year}`);
      console.log(`Hãng: ${this.company}`);
      console.log('-------------------------');
    }
}

const vehicle1 = new Vehicle("Civic", 2020, "Honda");
vehicle1.printInfo();