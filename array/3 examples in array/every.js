let numbers = [10, 20, 30, 40];

let result = numbers.every((num) => {
    return num > 0;
});

console.log(result);

let marks = [80, 65, 90, 45, 70];

let result1 = marks.every((mark) => {
    return mark >= 40;
});

console.log(result1);

let products = [
    { name: "Laptop", available: true },
    { name: "Mouse", available: true },
    { name: "Keyboard", available: false }
];

let result2 = products.every((product) => {
    return product.available === true;
});

console.log(result2);