document.getElementById('contactForm').addEventListener('submit', function(event) {
    // Prevent the form from submitting the traditional way
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const errorMessage = document.getElementById('error-message');

    // Simple email validation regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Reset error message
    errorMessage.textContent = '';

    // Validation checks
    if (name === '' || email === '') {
        errorMessage.textContent = 'Please fill in all required fields.';
        return;
    }

    if (!emailPattern.test(email)) {
        errorMessage.textContent = 'Please enter a valid email address.';
        return;
    }

    // If validation passes
    alert('Form submitted successfully!');
    // Here you would typically send the data to a server
    // For now, we'll just log it and reset the form
    console.log({ name, email });
    this.reset();
});