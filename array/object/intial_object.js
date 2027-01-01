let student = {
  name: "Ruchit",
  age: 21,
  course: "BCA",
  city: "Ahmedabad",
};

console.log(student);

let student1 = {
    name: "Ruchit",
    age: 21,
    city: "Ahmedabad"
};

console.log(student1.name);
console.log(student1["age"]);
console.log(student1.city);

let student2 = {
    name: "Ruchit",
    age: 21
};

student2.age = 22;

student2.city = "Ahmedabad";

console.log(student2);