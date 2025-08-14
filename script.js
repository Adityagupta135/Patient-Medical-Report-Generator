const registrationForm = document.getElementById('registrationForm');

registrationForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    // Collecting form data
    const formData = new FormData(registrationForm);
    const data = Object.fromEntries(formData.entries());

    try {
        // Sending data to backend API for registration
        const response = await fetch('http://localhost:5000/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            alert('Registration successful!');
            registrationForm.reset();
            // Optionally, you can redirect the user to the login page after successful registration
            window.location.href = 'login.html';
        } else {
            const error = await response.json();
            alert('Error: ' + error.error);
        }
    } catch (err) {
        console.error('Error:', err);
        alert('An error occurred while registering.');
    }
});
