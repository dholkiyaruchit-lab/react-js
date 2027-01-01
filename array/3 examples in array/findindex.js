let numbers = [10, 15, 25, 30, 40];

let result = numbers.findIndex((num) => {
    return num > 20;
});

console.log(result);

let students1 = ["Ruchit", "Rahul", "Amit", "Jay"];

let result1 = students1.findIndex((name) => {
    return name === "Amit";
});

console.log(result1);

let students2 = [
    { name: "Ruchit", marks: 85 },
    { name: "Rahul", marks: 35 },
    { name: "Amit", marks: 70 }
];

let result2 = students2.findIndex((student) => {
    return student.marks < 40;
});

console.log(result2);