// Get DOM elements
const form = document.getElementById("registrationForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

// Load saved username from localStorage
window.addEventListener("DOMContentLoaded", () => {
  const savedUsername = localStorage.getItem("savedUsername");
  if (savedUsername) username.value = savedUsername;
});

// validate functions that validate esername, email and password

function validateUser(){
    if (username.validity.valueMissing){
        usernameError.textContent = "Username is required.";
    } else if (username.validity.tooShort) {
        usernameError.textContent = "Your username must be atleast 3 charactiers.";
    } else {
        usernameError.textContent = "";
    }

}

function validateEmail(){
    if (email.validity.valueMissing){
        emailError.textContent = "Email is required.";
    } else if (email.validity.typeMismatch){
        emailError.textContent = "Please enter a valid email address";
    } else {
        emailError.textContent = "";
    }
}

function validatePassword(){
    if (password.validity.valueMissing){
        passwordError.textContent = "Password is required"
    } else if (password.validity.tooShort) {
        passwordError.textContent = "Password must be at least 8 characters.";
    } else if (password.validity.patternMismatch) {
        passwordError.textContent = "Password must contain uppercase, lowercase, and a number.";
    } else {
        passwordError.textContent = "";
    }
}

function validateConfirmpassord(){
    if (confirmPassword.value.trim() === "") {
        confirmPasswordError.textContent = "Please confirm your password.";
    } else if (confirmPassword.value !== password.value) {
        confirmPasswordError.textContent = "Passwords do not match.";
    } else {
        confirmPasswordError.textContent = "";
    }
}

username.addEventListener("input", validateUser);
email.addEventListener("input", validateEmail);
password.addEventListener("input", () =>{
    validatePassword();
    validateConfirmpassord();
});
confirmPassword.addEventListener("input", validateConfirmpassord);



//submit > goes through validation then check if it has errors if it has errors it notify you and if it doesnt it let you know it was successful, reset the form and keep the saved username
form.addEventListener("submit", (event) => {
    event.preventDefault();

    validateUser();
    validateEmail();
    validatePassword();
    validateConfirmpassord();

    const errorElements = document.querySelectorAll(".error-message");
    const hasErrors = [...errorElements].some(err => err.textContent !== "");

    if (!hasErrors){
        alert("Your Registration was successful!");
        localStorage.setItem("savedUsername",username.value);
        form.reset();
        username.value = localStorage.getItem("savedUsername");
    } else {
        alert("Your form is incomplete");e
    }
});