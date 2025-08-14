window.onload = function() {
     // Retrieve data from localStorage
     const prescriptionDetails = JSON.parse(localStorage.getItem('prescriptionDetails'));
     const billDetails = JSON.parse(localStorage.getItem('billDetails'));
 
     // Check if the data is available
     if (prescriptionDetails && billDetails) {
         // Display appointment info
         document.getElementById('appointmentTime').textContent = prescriptionDetails.appointmentTime || 'Not Available';
         document.getElementById('doctorName').textContent = prescriptionDetails.doctor || 'Not Available';
 
         // Display prescription details
         document.getElementById('prescription').textContent = prescriptionDetails.prescription || 'Not Available';
 
         // Display bill details
         document.getElementById('billAmount').textContent = billDetails.billAmount || 'Not Available';
     } else {
         // If no data is available, alert the user
         alert('No data found! Please ensure you have an active appointment and prescription.');
         window.location.href = 'login.html'; // Redirect to login page if data is missing
     }
 
     // Back button functionality
     document.getElementById('backBtn').addEventListener('click', function() {
         window.location.href = 'dashboard.html'; // Redirect to the dashboard
     });
 };
 