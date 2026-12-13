
// // 1. getElementById()
// // Selects one element using its ID.

// let heading = document.getElementById("myHeading");
// console.log("getElementById:", heading);


// // 2. getElementsByClassName()
// // Selects all elements having a particular class.

// let messages = document.getElementsByClassName("message");
// console.log("getElementsByClassName:", messages);


// // 3. getElementsByTagName()
// // Selects all elements having a particular HTML tag.

// let buttons = document.getElementsByTagName("button");
// console.log("getElementsByTagName:", buttons);


// // 4. querySelector()
// // Selects only the first matching element.

// let message = document.querySelector(".message");
// console.log("querySelector:", message);


// // 5. querySelectorAll()
// // Selects all matching elements.

// let allMessages = document.querySelectorAll(".message");
// console.log("querySelectorAll:", allMessages);


// // 6. textContent
// // Changes the heading text.

// heading.textContent = "I am learning DOM Manipulation";




let heading = document.getElementById("myHeading");
console.log("Heading:", heading.textContent);
heading.textContent = "Hello! How are you."
console.log("Heading:", heading.textContent);
let msg = document.getElementById("message");
console.log("Before:", msg.textContent);
msg.textContent = "I am learning DOM step by step"
console.log("After:", msg.textContent);
let heading2 = document.getElementById("heading");
console.log(heading2.innerText);

let message3 = document.getElementById("message3");
message3.innerHTML = "<h3>Welcome to DOM!</h3>";

heading.classList.add("green")

let clslist = document.getElementById("clslist");
let listbtn = document.getElementById("listbtn");

listbtn.addEventListener("click", function() {
    clslist.classList.toggle("green");
});

let username = document.getElementById("username");
let result = document.getElementById("result");
username.addEventListener("input", function(){
    result.textContent= username.value;
}) 
let username2 = document.getElementById("username2");
let result2 = document.getElementById("result2");
username2.addEventListener("change", function() {
    result2.textContent = username2.value;
});


let form = document.getElementById("studentForm");
let studentName = document.getElementById("studentName");
let result3 = document.getElementById("result3");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    result.textContent = "Welcome " + studentName.value;
});

// Event	When it runs
// click	When user clicks
// input	While user types
// change	When a change is committed
// submit	When user submits a form


let container = document.getElementById("container");
let paragraph = document.createElement("p");
paragraph.textContent = "Student 1";
container.appendChild(paragraph);
container.append("Hello Students!");
container.append(paragraph, "Welcome!");
container.appendChild(paragraph);

let box = document.getElementById("box");
let heading = document.createElement("h2");

heading.textContent = "Hello";
box.appendChild(heading);

let hed = document.getElementById("myHeading");

hed .remove();


let text3 = document.getElementById("text3");
text3.remove();