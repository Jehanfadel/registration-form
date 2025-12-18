const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");


form.addEventListener("submit", function(e){
     // منع الارسال التلقائي
    e.preventDefault(); 
    validateForm();
   
})
function validateForm() {
    clearErrors();

    let isValid = true;

    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
        isValid = false;
    }

    if (emailInput.value.trim() === "") {
        showError(emailInput, "Email is required");
        isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
        showError(emailInput, "Email is not valid");
        isValid = false;
    }

    if (passwordInput.value === "") {
        showError(passwordInput, "Password is required");
        isValid = false;
    }

    if (confirmPasswordInput.value === "") {
        showError(confirmPasswordInput, "Please confirm your password");
        isValid = false;
    } else if (passwordInput.value !== confirmPasswordInput.value) {
        showError(confirmPasswordInput, "Passwords do not match");
        isValid = false;
    }

    if (isValid) {
        alert("Registration successful!");
        form.reset();
    }
}
function showError(input, message) {
    const formGroup = input.parentElement;
    const errorMessage = formGroup.querySelector(".error-message");
    errorMessage.textContent = message;
}

function clearErrors() {
    const errors = document.querySelectorAll(".error-message");
    errors.forEach(function (error) {
        error.textContent = "";
    });
}
function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}
