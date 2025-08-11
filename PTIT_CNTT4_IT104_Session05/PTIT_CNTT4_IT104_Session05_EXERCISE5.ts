class Rectangle{
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    setWidth(width: number): void {
        this.width = width;
    }

    setHeight(height: number): void {
        this.height = height;
    }
    
    acreage(): number {
        return this.width * this.height;
    }

    perimeter(): number {
        return 2 * (this.width + this.height);
    }

    printInfo(): void {
        console.log(`Chiều rộng: ${this.width}`);
        console.log(`Chiều cao: ${this.height}`);
        console.log(`Diện tích: ${this.acreage()}`);
        console.log(`Chu vi: ${this.perimeter()}`);
        console.log('----------------------');
    }
}

const rectangle1 = new Rectangle(5, 10);
rectangle1.printInfo();
rectangle1.setWidth(7);
rectangle1.setHeight(12);
rectangle1.printInfo();