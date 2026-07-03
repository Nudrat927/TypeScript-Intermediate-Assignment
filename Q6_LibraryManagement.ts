interface Book {
    bookId: number;
    title: string;
    author: string;
    category: string;
    available: boolean;
}

// Store five books
const libraryStock: Book[] = [
    { bookId: 1001, title: "The Secret Garden", author: "Frances Hodgson Burnett", category: "Fiction", available: true },
    { bookId: 1002, title: "Introduction to TypeScript", author: "Anders Hejlsberg", category: "Educational", available: false },
    { bookId: 1003, title: "A Little Princess", author: "Frances Hodgson Burnett", category: "Fiction", available: true },
    { bookId: 1004, title: "Database Systems", author: "C.J. Date", category: "Technical", available: true },
    { bookId: 1005, title: "Clean Code", author: "Robert C. Martin", category: "Technical", available: false }
];

console.log("--- Library Catalogue Status ---");
libraryStock.forEach(b => {
    console.log(`ID: ${b.bookId} | Title: "${b.title}" | Available: ${b.available ? "Yes" : "No"}`);
});

console.log("\n--- Books Ready For Issuance ---");
const availableBooks = libraryStock.filter(b => b.available);
availableBooks.forEach(b => {
    console.log(`• "${b.title}" by ${b.author}`);
});

console.log(`\nTotal Available Books Count: ${availableBooks.length}`);