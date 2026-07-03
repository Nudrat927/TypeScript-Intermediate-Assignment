interface Product {
    productId: number;
    productName: string;
    price: number;
    quantity: number;
}

// Store five products
const cart: Product[] = [
    { productId: 1, productName: "Laptop Sleeve", price: 1500, quantity: 1 },
    { productId: 2, productName: "Wireless Mouse", price: 2500, quantity: 2 },
    { productId: 3, productName: "Mechanical Keyboard", price: 6500, quantity: 1 },
    { productId: 4, productName: "USB-C Cable", price: 800, quantity: 3 },
    { productId: 5, productName: "Desk Mat", price: 1800, quantity: 2 }
];

console.log("--- Shopping Cart Item Details ---");
let grandTotal = 0;

cart.forEach(product => {
    const totalProductPrice = product.price * product.quantity;
    grandTotal += totalProductPrice;
    console.log(`Item: ${product.productName} | Price: PKR ${product.price} | Qty: ${product.quantity} | Total: PKR ${totalProductPrice}`);
});

// Display grand total bill
console.log("\n-------------------------------------------");
console.log(`Grand Total Bill: PKR ${grandTotal}`);
console.log("-------------------------------------------");