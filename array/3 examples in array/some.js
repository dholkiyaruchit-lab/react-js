let numbers = [1, 3, 5, 8, 9];

let result = numbers.some((num) => {
    return num % 2 === 0;
});

console.log(result);

let marks = [80, 75, 35, 90];

let result1 = marks.some((mark) => {
    return mark < 40;
});

console.log(result1);

let products = [
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 },
    { name: "Laptop", price: 50000 }
];

let result2 = products.some((product) => {
    return product.price > 40000;
});

console.log(result2);