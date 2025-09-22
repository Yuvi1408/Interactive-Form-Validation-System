document.addEventListener('DOMContentLoaded', () => {
    // Get form elements
    const form = document.getElementById('registrationForm');
    const submitBtn = document.getElementById('submitBtn');
    const formSubmissionMessage = document.getElementById('formSubmissionMessage');
    
    // Input fields
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const websiteInput = document.getElementById('website');
    const birthdateInput = document.getElementById('birthdate');
    
    // Error message elements
    const fullNameError = document.getElementById('fullName-error');
    const emailError = document.getElementById('email-error');
    const phoneError = document.getElementById('phone-error');
    const passwordError = document.getElementById('password-error');
    const confirmPasswordError = document.getElementById('confirmPassword-error');
    const websiteError = document.getElementById('website-error');
    const birthdateError = document.getElementById('birthdate-error');
    
    // Password strength elements
    const strengthMeter = document.querySelector('.strength-meter');
    const strengthValue = document.getElementById('strength-value');
    
    // Validation patterns
    const patterns = {
        fullName: /^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^\+?(\d{1,3})?[-. ]?\(?\d{3}\)?[-. ]?\d{3}[-. ]?\d{4}$/,
        website: /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/
    };
    
    // Add event listeners for real-time validation
    fullNameInput.addEventListener('input', () => validateFullName());
    emailInput.addEventListener('input', () => validateEmail());
    phoneInput.addEventListener('input', () => validatePhone());
    passwordInput.addEventListener('input', () => {
        validatePassword();
        updatePasswordStrength();
        if (confirmPasswordInput.value) validateConfirmPassword();
    });
    confirmPasswordInput.addEventListener('input', () => validateConfirmPassword());
    websiteInput.addEventListener('input', () => validateWebsite());
    birthdateInput.addEventListener('input', () => validateBirthdate());
    
    // Add blur event listeners for validation when focus leaves the field
    fullNameInput.addEventListener('blur', () => validateFullName());
    emailInput.addEventListener('blur', () => validateEmail());
    phoneInput.addEventListener('blur', () => validatePhone());
    passwordInput.addEventListener('blur', () => validatePassword());
    confirmPasswordInput.addEventListener('blur', () => validateConfirmPassword());
    websiteInput.addEventListener('blur', () => validateWebsite());
    birthdateInput.addEventListener('blur', () => validateBirthdate());
    
    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validate all fields before submission
        const isFullNameValid = validateFullName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        const isWebsiteValid = validateWebsite();
        const isBirthdateValid = validateBirthdate();
        
        // Check if all required fields are valid
        if (isFullNameValid && isEmailValid && isPhoneValid && 
            isPasswordValid && isConfirmPasswordValid && isBirthdateValid && 
            (websiteInput.value === '' || isWebsiteValid)) {
            
            // Form is valid, show success message
            formSubmissionMessage.textContent = 'Registration successful! Thank you for submitting the form.';
            formSubmissionMessage.className = 'submission-message success';
            
            // In a real application, you would send the data to a server here
            console.log('Form submitted successfully');
            console.log({
                fullName: fullNameInput.value,
                email: emailInput.value,
                phone: phoneInput.value,
                password: passwordInput.value,
                website: websiteInput.value,
                birthdate: birthdateInput.value
            });
            
            // Reset form after successful submission
            form.reset();
            resetValidationStyles();
        } else {
            // Form is invalid, show error message
            formSubmissionMessage.textContent = 'Please correct the errors in the form before submitting.';
            formSubmissionMessage.className = 'submission-message error';
        }
    });
    
    // Validation functions
    function validateFullName() {
        if (!fullNameInput.value) {
            setInvalid(fullNameInput, fullNameError, 'Full name is required');
            return false;
        } else if (!patterns.fullName.test(fullNameInput.value)) {
            setInvalid(fullNameInput, fullNameError, 'Please enter a valid name (letters, spaces, and common punctuation only)');
            return false;
        } else {
            setValid(fullNameInput, fullNameError);
            return true;
        }
    }
    
    function validateEmail() {
        if (!emailInput.value) {
            setInvalid(emailInput, emailError, 'Email address is required');
            return false;
        } else if (!patterns.email.test(emailInput.value)) {
            setInvalid(emailInput, emailError, 'Please enter a valid email address (e.g., name@example.com)');
            return false;
        } else {
            setValid(emailInput, emailError);
            return true;
        }
    }
    
    function validatePhone() {
        if (!phoneInput.value) {
            setInvalid(phoneInput, phoneError, 'Phone number is required');
            return false;
        } else if (!patterns.phone.test(phoneInput.value)) {
            setInvalid(phoneInput, phoneError, 'Please enter a valid phone number, including your area code');
            return false;
        } else {
            setValid(phoneInput, phoneError);
            return true;
        }
    }
    
    function validatePassword() {
        if (!passwordInput.value) {
            setInvalid(passwordInput, passwordError, 'Password is required');
            return false;
        } else if (passwordInput.value.length < 8) {
            setInvalid(passwordInput, passwordError, 'Password must be at least 8 characters long');
            return false;
        } else {
            setValid(passwordInput, passwordError);
            return true;
        }
    }
    
    function validateConfirmPassword() {
        if (!confirmPasswordInput.value) {
            setInvalid(confirmPasswordInput, confirmPasswordError, 'Please confirm your password');
            return false;
        } else if (confirmPasswordInput.value !== passwordInput.value) {
            setInvalid(confirmPasswordInput, confirmPasswordError, 'Passwords do not match');
            return false;
        } else {
            setValid(confirmPasswordInput, confirmPasswordError);
            return true;
        }
    }
    
    function validateWebsite() {
        if (websiteInput.value && !patterns.website.test(websiteInput.value)) {
            setInvalid(websiteInput, websiteError, 'Please enter a valid website URL (e.g., https://example.com)');
            return false;
        } else {
            setValid(websiteInput, websiteError);
            return true;
        }
    }
    
    function validateBirthdate() {
        if (!birthdateInput.value) {
            setInvalid(birthdateInput, birthdateError, 'Date of birth is required');
            return false;
        } else {
            const birthDate = new Date(birthdateInput.value);
            const today = new Date();
            
            if (birthDate > today) {
                setInvalid(birthdateInput, birthdateError, 'Date of birth cannot be in the future');
                return false;
            } else {
                setValid(birthdateInput, birthdateError);
                return true;
            }
        }
    }
    
    // Password strength checker
    function updatePasswordStrength() {
        const password = passwordInput.value;
        let strength = 0;
        
        // Clear previous strength classes
        strengthMeter.className = 'strength-meter';
        
        if (!password) {
            strengthValue.textContent = 'None';
            return;
        }
        
        // Length check
        if (password.length >= 8) strength += 1;
        if (password.length >= 12) strength += 1;
        
        // Character variety checks
        if (/[A-Z]/.test(password)) strength += 1;
        if (/[a-z]/.test(password)) strength += 1;
        if (/[0-9]/.test(password)) strength += 1;
        if (/[^A-Za-z0-9]/.test(password)) strength += 1;
        
        // Update strength meter
        if (strength <= 2) {
            strengthMeter.classList.add('weak');
            strengthValue.textContent = 'Weak';
        } else if (strength <= 4) {
            strengthMeter.classList.add('medium');
            strengthValue.textContent = 'Medium';
        } else if (strength <= 5) {
            strengthMeter.classList.add('strong');
            strengthValue.textContent = 'Strong';
        } else {
            strengthMeter.classList.add('very-strong');
            strengthValue.textContent = 'Very Strong';
        }
    }
    
    // Helper functions for validation styling
    function setValid(inputElement, errorElement) {
        inputElement.classList.remove('invalid');
        inputElement.classList.add('valid');
        errorElement.textContent = '';
    }
    
    function setInvalid(inputElement, errorElement, message) {
        inputElement.classList.remove('valid');
        inputElement.classList.add('invalid');
        errorElement.textContent = message;
    }
    
    function resetValidationStyles() {
        // Reset all input fields
        const inputs = form.querySelectorAll('input');
        const errorMessages = form.querySelectorAll('.error-message');
        
        inputs.forEach(input => {
            input.classList.remove('valid', 'invalid');
        });
        
        errorMessages.forEach(error => {
            error.textContent = '';
        });
        
        // Reset password strength
        strengthMeter.className = 'strength-meter';
        strengthValue.textContent = 'None';
        
        // Clear submission message
        formSubmissionMessage.textContent = '';
        formSubmissionMessage.className = 'submission-message';
    }
});