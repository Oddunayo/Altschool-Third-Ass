// Function A: Validates the Full Name (Must have 2 words)
function validateName(name) {
    if (name === "" || name.split(/\s+/).length < 2) {
        alert("Name Error: Full Name must contain at least 2 words (e.g., First Name and Last Name).");
        return false;
    }
    return true; 
}

// Function B: Validates the Email Format
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Email Error: Please enter a valid email address (e.g., user@domain.com).");
        return false;
    }
    return true;
}

// Function C: Validates Password Complexity and Length
function validatePassword(password) {
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if (!passwordRegex.test(password)) {
        alert("Password Error: Password must be at least 8 characters long and contain one uppercase letter, one number, and one special character (!@#$%^&*).");
        return false;
    }
    return true; 
}

// Function D: Validates the Age
function validateAge(age) {
    if (isNaN(age) || age < 18) {
        alert("Age Error: You must be 18 years or older to register.");
        return false;
    }
    return true; 
}

function validateForm() {
    // 1. Get ALL values once
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const age = parseInt(document.getElementById('age').value);

    
    if (!validateName(name)) { return false; } 
    if (!validateEmail(email)) { return false; } 
    if (!validatePassword(password)) { return false; } 
    if (!validateAge(age)) { return false; } 
    
    
    if (password !== confirmPassword) {
        alert("Confirm Password Error: Password and Confirm Password fields do not match.");
        return false;
    }

    // 3. Success
    alert("Success! Registration is valid and form is ready for submission.");
    return true; 
}
