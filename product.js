// C1
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// C2
const products = [
    new Product(1, "iPhone 15 Pro Max", 35000000, 10, "Smartphone", true),
    new Product(2, "Samsung Galaxy S24 Ultra", 32000000, 5, "Smartphone", true),
    new Product(3, "Apple Watch Series 9", 12000000, 0, "Accessories", false),
    new Product(4, "AirPods Pro 2", 6000000, 15, "Accessories", true),
    new Product(5, "Dell XPS 13", 40000000, 3, "Laptop", true),
    new Product(6, "Logitech MX Master 3S", 2500000, 8, "Accessories", true)
];

// C3
const namePriceArray = products.map(p => ({ name: p.name, price: p.price }));

// C4
const inStockProducts = products.filter(p => p.quantity > 0);

// C5
const hasExpensiveProduct = products.some(p => p.price > 30000000);

// C6
const allAccessoriesAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);

// C7
const totalInventoryValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

// C8
console.log('Tên sản phẩm - Danh mục - Trạng thái');
for (const p of products) {
    console.log(`${p.name} - ${p.category} - ${p.isAvailable ? 'Đang bán' : 'Ngừng bán'}`);
}

// C9
console.log('\nThuộc tính và giá trị của sản phẩm đầu tiên:');
for (const key in products[0]) {
    if (Object.hasOwnProperty.call(products[0], key)) {
        console.log(`${key}: ${products[0][key]}`);
    }
}

// C10
const availableAndInStockNames = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);
console.log('\nTên các sản phẩm đang bán và còn hàng:', availableAndInStockNames);
