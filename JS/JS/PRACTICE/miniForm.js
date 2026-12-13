let form = document.getElementById("studentForm");
let nameInput = document.getElementById("studentName");
let message = document.getElementById("message");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let password = passwordInput.value;

    if (name === "") {
        message.textContent = "Name is required!";
        return;
    }

    if (email === "") {
        message.textContent = "Email is required!";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        message.textContent = "Please enter a valid email!";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters!";
        return;
    }

    message.textContent = "Registration successful!";
});