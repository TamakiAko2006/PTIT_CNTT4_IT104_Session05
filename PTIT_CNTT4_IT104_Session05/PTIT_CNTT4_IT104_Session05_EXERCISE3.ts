class Employee {
  public name: string;       
  protected company: string;   
  private phone: string;       

  constructor(name: string, company: string, phone: string) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }

  printInfo(): void {
    console.log(`Name: ${this.name}`);
    console.log(`Company: ${this.company}`);
    console.log(`Phone: ${this.phone}`);
  }
}

const emp1 = new Employee("Nguyen Van A", "ABC Corp", "0901234567");
emp1.printInfo();
