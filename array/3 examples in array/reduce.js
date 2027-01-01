let numbers = [10, 20, 30, 40];

let result = numbers.reduce((total, num) => {
    return total + num;
}, 0);

console.log(result);

let numbers1 = [10, 50, 30, 90, 20];

let result1 = numbers1.reduce((max, num) => {
    return num > max ? num : max;
});

console.log(result1);

let cart = [
    { product: "Laptop", price: 50000 },
    { product: "Mouse", price: 500 },
    { product: "Keyboard", price: 1500 }
];

let result2 = cart.reduce((total, item) => {
    return total + item.price;
}, 0);

console.log(result2);