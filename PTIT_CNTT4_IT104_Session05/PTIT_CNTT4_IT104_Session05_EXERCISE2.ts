class Student {
  id: number;
  age: number;
  email: string;

  constructor(id: number, age: number, email: string) {
    this.id = id;
    this.age = age;
    this.email = email;
  }

  printInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Age: ${this.age}`);
    console.log(`Email: ${this.email}`);
    console.log('----------------------');
  }
}

let students: Student[] = [];

const student1 = new Student(101, 20, 'student1@gmail.com');
const student2 = new Student(102, 21, 'student2@gmail.com');
const student3 = new Student(103, 19, 'student3@gmail.com');

students.push(student1, student2, student3);

for (const student of students) {
  student.printInfo();
}
