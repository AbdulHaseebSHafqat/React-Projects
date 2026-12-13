
let form = document.getElementById("studentForm");

let nameInput = document.getElementById("studentName");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");

let message = document.getElementById("message");
let studentList = document.getElementById("studentList");

let students = [];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let password = passwordInput.value;

    // Name validation
    if (name === "") {
        message.textContent = "Name is required!";
        message.style.color = "red";
        return;
    }

    // Email validation
    if (email === "") {
        message.textContent = "Email is required!";
        message.style.color = "red";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        message.textContent = "Please enter a valid email!";
        message.style.color = "red";
        return;
    }

    // Password validation
    if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters!";
        message.style.color = "red";
        return;
    }

    // Create student object
    let student = {
        name: name,
        email: email
    };

    // Add student to array
    students.push(student);

    // Display student
    displayStudents();

    // Success message
    message.textContent = "Registration successful!";
    message.style.color = "green";

    // Clear form
    form.reset();
});


// Function to display students
function displayStudents() {
    studentList.innerHTML = "";

    students.forEach(function(student, index) {

        let li = document.createElement("li");

        li.textContent = student.name + " - " + student.email + " ";

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.style.width = "auto";
        deleteButton.style.padding = "6px 10px";
        deleteButton.style.marginLeft = "10px";

        deleteButton.addEventListener("click", function() {
            students.splice(index, 1);
            displayStudents();
        });

        li.appendChild(deleteButton);

        studentList.appendChild(li);
    });
}
