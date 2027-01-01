let numbers = [10, 20, 30, 40];

numbers.forEach((num) => {
    console.log(num);
});

let students = ["Ruchit", "Rahul", "Amit"];

students.forEach((name) => {
    console.log("Student: " + name);
});

let numbers1 = [10, 20, 30, 40];

let total = 0;

numbers1.forEach((num) => {
    total += num;
});

console.log(total);