class Book {
    private id : number; //đã thêm thuộc tính id
    private title: string;
    private author: string;

  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
    this.id = Math.floor(Math.random() * 10000); // Tạo ID ngẫu nhiên
  }

   getId(): number { // Phương thức để lấy ID
    return this.id;
  }

  getInfo(): string {
    return `Title: ${this.title}, Author: ${this.author}`;
  }
  updateInfo(newTitle: string, newAuthor: string): void {
    this.title = newTitle;
    this.author = newAuthor;
  }
}

class Library {
  private books: Book[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }

  viewBooks(): void {
    console.log("Danh sách sách trong thư viện:");
    for (const book of this.books) {
      console.log(book.getInfo());
    }
  }

   //  Xóa sách theo ID (bài 9)
  deleteBookById(id: number): void {
    const initialLength = this.books.length;
    this.books = this.books.filter(book => book.getId() !== id);

    if (this.books.length < initialLength) {
      console.log(` Đã xóa sách có ID ${id}.`);
    } else {
      console.log(` Không tìm thấy sách có ID ${id} để xóa.`);
    }
  }
// Phương thức để cập nhật thông tin sách theo ID
  updateBookById(id: number, newTitle: string, newAuthor: string): void {
    const book = this.books.find(book => book.getId() === id);
    if (book) {
      book.updateInfo(newTitle, newAuthor);
      console.log(`Sách có ID ${id} đã được cập nhật.`);
    } else {
      console.log(`Không tìm thấy sách có ID ${id}.`);
    }
  }
    // Phương thức để tìm kiếm sách theo tên (bài 8)
    searchBookByTitle(title: string): void {
    const lowerSearch = title.toLowerCase();
    const foundBooks = this.books.filter(book => 
      book.getInfo().toLowerCase().includes(lowerSearch)
    );

    if (foundBooks.length > 0) {
      console.log(`Tìm thấy ${foundBooks.length} quyển sách với tên "${title}":`);
      for (const book of foundBooks) {
        console.log(book.getInfo());
      }
    } else {
      console.log(`Không tìm thấy quyển sách nào với tên "${title}".`);
    }
  }
}

const book1 = new Book("Clean Code", "Robert C. Martin");
const book2 = new Book("The Pragmatic Programmer", "Andrew Hunt");
const book3 = new Book("Design Patterns", "Erich Gamma");
const book4 = new Book("You Don't Know JS", "Kyle Simpson");
const book5 = new Book("Refactoring", "Martin Fowler");

const myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);

myLibrary.viewBooks();
