// Get form and input elements
const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

// Get error message elements
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

// Function to validate the email
function validateEmail(email) {
    // Check if email includes '@'
    return email.includes('@');
}

// Function to validate the password
function validatePassword(password) {
    // Check if password is at least 6 characters long
    return password.length >= 6;
}

// Handle form submission
form.addEventListener('submit', function(event) {
    // Clear previous error messages
    emailError.textContent = '';
    passwordError.textContent = '';

    let isValid = true;

    // Validate email
    if (!validateEmail(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email with "@"';
        isValid = false;
    }

    // Validate password
    if (!validatePassword(passwordInput.value)) {
        passwordError.textContent = 'Password must be at least 6 characters long';
        isValid = false;
    }

    // If the form is invalid, prevent submission
    if (!isValid) {
        event.preventDefault(); // Prevent form from submitting
    }
});
