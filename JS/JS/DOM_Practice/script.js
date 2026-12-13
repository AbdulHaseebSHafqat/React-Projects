let form = document.getElementById("studentForm");

let nameInput = document.getElementById("studentName");

let emailInput = document.getElementById("studentEmail");

let result = document.getElementById("result");
heading.textContent = "Welcome to JavaScript DOM!";
console.log(nameInput);
console.log(emailInput);
console.log(form);
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let studentName = nameInput.value;

    result.textContent = "Welcome " + studentName;

});