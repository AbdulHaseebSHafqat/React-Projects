// JavaScript data types:


let name = "Sara";       // String
let age = 22;            // Number
let isLearning = true;   // Boolean
let skill = ["HTML", "CSS", "JS"]; // Array
let student = { name: "Sara", age: 22 }; // Object
let result = null;       // Null
let score;               // Undefined

let marks = 85;
if (marks >= 90 && marks <= 100){
    console.log("A grade")
}else if(marks >= 80 && marks <= 89){
    console.log("B grade")
}else if(marks >= 70 && marks <= 79){
    console.log("C grade")
}else{
    console.log("Fail")
}

function greet() {
    console.log("Hello, welcome to the course!");
}
greet();
function greet(name) {
    console.log("Hello " + name);
}
function calculateTotal(price, quantity) {
    return price * quantity;
}
function isAdult(age) {
    return age >= 18;
}
greet("Abdul Haseeb");

let total = calculateTotal(500, 4);
console.log(total);

console.log(isAdult(22));

const greet = (name) => {
    return "Hello " + name;
};
const square = (number) => number * number;

console.log(square(5));
// subtract two numbers.
const subtract = (a,b)=>{
      console.log(a-b);
}

// calculateDiscount(price, discount) → calculate discounted price.

// Formula: price - (price * discount / 100)

const calculateDiscunt = (price, discount) => {
    return price - (price * discount / 100);
}   
const EvenNumber = (num)=>{
    if (num%2 == 0){
        console.log("Even Number");
    }else{
        console.log("Odd Number");
    }
}

let skills = ["HTML", "CSS", "JavaScript"];

console.log(skills);
let fruits = ["Apple", "Banana"];

fruits.push("Mango");
console.log(fruits);

fruits.pop();
console.log(fruits);

console.log(fruits.length);
console.log(fruits.includes("Apple"));

let fruit = ["Apple", "Banana", "Mango"];

for (let i = 0; i < fruit.length; i++) {
    console.log(fruit[i]);
}
fruits.forEach((fruit) => {
    console.log(fruit);
});

let numbers = [1, 2, 3, 4];
let doubled = numbers.map((num)=>{
    return num * 2;
})
console.log(doubled);

let prices = [100, 200, 300, 400, 500];
console.log(prices)
prices.push(600)
prices.pop()
prices.forEach((price)=>{
    console.log(price)
})

let increasedPrices  = prices.map((pric)=>{
    return pric* 1.10
})
console.log(increasedPrices);

let pri = [100, 200, 300, 400, 500];

let expensive = pri.filter((price) => {
    return price >= 300;
});

console.log(expensive);

let scores = [100, 200, 300, 400, 500];

let results = scores.find((rslt)=>{
    return rslt > 250;

})
console.log(result);

// Array of objects


let products = [
    {
        id: 1,
        name: "Laptop",
        price: 80000
    },
    {
        id: 2,
        name: "Mobile",
        price: 50000
    },
    {
        id: 3,
        name: "Tablet",
        price: 30000
    }
];
// Array destructuring

let skil = ["HTML", "CSS", "JavaScript"];

let [first, second, third] = skil;

console.log(first);  // HTML
console.log(second); // CSS
console.log(third);  // JavaScriptz

// Object destructuring
let { names, ages, city } = student;

console.log(names);
console.log(ages);
console.log(city);

let fst = [1,2,3]
let snd = [4,5,6]
let combined = [...fst , ...snd];
console.log(combined);