const form = document.getElementById('leform');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm');
const message = document.getElementById('message');

// Check while typing (optional, nice UX)
confirmPassword.addEventListener('input', () => {
    if (confirmPassword.value === '') {
        message.textContent = '';
    } else if (password.value === confirmPassword.value) {
        message.textContent = '✓ Passwords match';
        message.style.color = 'green';
    } else {
        message.textContent = '✗ Passwords do not match';
        message.style.color = 'red';
    }
});

// Check on submit
form.addEventListener('submit', (e) => {
    if (password.value !== confirmPassword.value) {
        e.preventDefault(); // stop form from submitting
        message.textContent = '✗ Passwords do not match';
        message.style.color = 'red';
        confirmPassword.focus();
    } else {
        // Passwords match — form submits normally
        alert('Passwords match! Form would submit now.');
    }
});