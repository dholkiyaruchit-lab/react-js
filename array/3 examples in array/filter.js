let numbers = [1, 2, 3, 4, 5, 6];

let result = numbers.filter((num) => {
    return num % 2 === 0;
});

console.log(result);

let numbers1 = [20, 45, 60, 75, 30, 90];

let result1 = numbers11.filter((num) => {
    return num > 50;
});

console.log(result1);

let students = [
    { name: "Ruchit", marks: 85 },
    { name: "Rahul", marks: 35 },
    { name: "Amit", marks: 70 },
    { name: "Jay", marks: 25 }
];

let result2 = students.filter((student) => {
    return student.marks >= 40;
});

console.log(result2);