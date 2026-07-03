interface InventoryItem {
    itemId: number;
    itemName: string;
    stockQuantity: number;
    unitPrice: number;
}

const warehouseStock: InventoryItem[] = [
    { itemId: 401, itemName: "Notebooks", stockQuantity: 50, unitPrice: 120 },
    { itemId: 402, itemName: "Gel Pens", stockQuantity: 8, unitPrice: 40 },
    { itemId: 403, itemName: "Drawing Boards", stockQuantity: 15, unitPrice: 450 },
    { itemId: 404, itemName: "Geometric Sets", stockQuantity: 5, unitPrice: 350 },
    { itemId: 405, itemName: "Permanent Markers", stockQuantity: 25, unitPrice: 80 }
];

console.log("--- Current Inventory Stock Details ---");
let totalInventoryValue = 0;

warehouseStock.forEach(item => {
    const value = item.stockQuantity * item.unitPrice;
    totalInventoryValue += value;
    console.log(`Item: ${item.itemName} | In Stock: ${item.stockQuantity} units | Price/Unit: PKR ${item.unitPrice}`);
});

console.log(`\nTotal Portfolio Inventory Value: PKR ${totalInventoryValue}`);

// Display items with stock less than 10
console.log("\n⚠️ --- Urgent Restock Alert (Stock < 10) --- ⚠️");
const lowStockItems = warehouseStock.filter(item => item.stockQuantity < 10);
lowStockItems.forEach(item => {
    console.log(`Alert: "${item.itemName}" running critically low! Only ${item.stockQuantity} remaining.`);
});