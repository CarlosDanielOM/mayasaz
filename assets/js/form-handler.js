// Form handling and validation for MayasAZ Landing Page

/**
 * Initialize form handling
 */
function initFormHandling() {
    // Form handling
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });
    }
    
    // Form input validation
    const formInputs = document.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

// Form validation and submission
function handleFormSubmission(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    // Add loading state
    submitButton.classList.add('loading');
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Remove loading state
        submitButton.classList.remove('loading');
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        
        // Show success message
        showSuccessMessage();
        
        // Reset form
        form.reset();
    }, 2000);
}

// Enhanced success message display with smooth animation
function showSuccessMessage() {
    const successMessage = document.createElement('div');
    successMessage.className = 'fixed top-20 right-4 bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg z-50 success-message';
    successMessage.style.opacity = '0';
    successMessage.style.transform = 'translateY(-20px) scale(0.95)';
    successMessage.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-check-circle mr-3 text-xl"></i>
            <div>
                <h4 class="font-semibold">Quote Request Sent!</h4>
                <p class="text-sm">We'll contact you within 24 hours.</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(successMessage);
    
    // Smooth fade-in animation
    requestAnimationFrame(() => {
        successMessage.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
        successMessage.style.opacity = '1';
        successMessage.style.transform = 'translateY(0) scale(1)';
    });
    
    // Remove message after 5 seconds with smooth fade-out
    setTimeout(() => {
        successMessage.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
        successMessage.style.opacity = '0';
        successMessage.style.transform = 'translateY(-20px) scale(0.95)';
        setTimeout(() => {
            successMessage.remove();
        }, 300);
    }, 5000);
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
    }
    
    return isValid;
}

// Enhanced form validation with smooth error transitions
function showFieldError(field, message) {
    clearFieldError(field);
    
    field.classList.add('border-red-500', 'field-error-shake');
    field.classList.remove('border-gray-300');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'text-red-500 text-sm mt-1 field-error';
    errorDiv.style.opacity = '0';
    errorDiv.style.transform = 'translateY(-10px)';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
    
    // Smooth fade-in animation
    requestAnimationFrame(() => {
        errorDiv.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
        errorDiv.style.opacity = '1';
        errorDiv.style.transform = 'translateY(0)';
    });
    
    // Remove shake animation after it completes
    setTimeout(() => {
        field.classList.remove('field-error-shake');
    }, 500);
}

function clearFieldError(field) {
    field.classList.remove('border-red-500', 'field-error-shake');
    field.classList.add('border-gray-300');
    
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.style.transition = 'opacity 0.2s ease-out, transform 0.2s ease-out';
        existingError.style.opacity = '0';
        existingError.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            existingError.remove();
        }, 200);
    }
}

