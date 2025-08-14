const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('http://localhost:5000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        if (response.ok) {
            const data = await response.json();
            alert('Login successful!');

            // Store patient data in local storage
            localStorage.setItem('patientData', JSON.stringify(data.patient));

            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        } else {
            const error = await response.json();
            alert('Error: ' + error.message);
        }
    } catch (err) {
        console.error('Error:', err);
        alert('An error occurred while logging in.');
    }
});
