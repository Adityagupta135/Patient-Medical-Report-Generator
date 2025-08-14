// Fetch patient data from localStorage
window.onload = function() {
     const patientData = JSON.parse(localStorage.getItem('patientData'));
     const disease = localStorage.getItem('disease');
     const appointmentTime = localStorage.getItem('appointmentTime');
     const doctorName = localStorage.getItem('doctorName'); 
 
     if (!patientData || !disease || !appointmentTime || !doctorName) {
         window.location.href = 'login.html';
         return;
     }
 
     // Display the patient details
     document.getElementById('patientName').textContent = patientData.fullName;
     document.getElementById('patientEmail').textContent = patientData.email;
     document.getElementById('patientPhone').textContent = patientData.phone;
     document.getElementById('patientAge').textContent = patientData.age;
     document.getElementById('patientGender').textContent = patientData.gender;
 
     // Display the disease and appointment details
     document.getElementById('disease').textContent = disease;
     document.getElementById('appointmentTime').textContent = appointmentTime;
     document.getElementById('doctorName').textContent = doctorName;  
     
 
     // Generate Prescription
     document.getElementById('generatePrescription').addEventListener('click', function() {
         const prescription = document.getElementById('prescriptionInput').value;
         if (prescription) {
             alert('Prescription Generated Successfully');
             // Store the prescription in localStorage
             const prescriptionDetails = {
                 prescription: prescription,
                 disease: disease,
                 doctor: doctorName,  // Assuming the doctor's name is saved in the patient data
                 appointmentTime: appointmentTime
             };
             localStorage.setItem('prescriptionDetails', JSON.stringify(prescriptionDetails));
         } else {
             alert('Please enter a prescription!');
         }
     });
 
     // Generate Bill based on the disease
     document.getElementById('generateBill').addEventListener('click', function() {
         let billAmount = 0;
 
         // Define the price based on the disease (for demo purposes)
         const diseasePrices = {
             "Asthma": 500,
             "Diabetes": 800,
             "Influenza": 400,
             "Hypertension": 800,
             "Migraine": 600,
             "Arthritis": 900,
             "Cancer": 5000,
             "Chronic Obstructive Pulmonary Disease (COPD)": 1500,
             "Heart Disease": 3000,
             "Anxiety": 700,
             "Depression": 800,
             "Stroke": 2500,
             "Pneumonia": 600,
             "Tuberculosis": 700,
             "HIV/AIDS": 2000,
             "Epilepsy": 1200,
             "Chronic Kidney Disease": 1500,
             "Obesity": 1000,
             "Gastroenteritis": 800,
             "Gout": 1200,
             "Endometriosis": 1500,
             "Psoriasis": 1000,
             "Eczema": 700,
             "Astigmatism": 600,
             "Celiac Disease": 1000,
             "Rheumatoid Arthritis": 1200,
             "Multiple Sclerosis": 3500,
             "Sickle Cell Disease": 1500,
             "Osteoporosis": 1200,
             "Parkinson's Disease": 3000,
             "Alzheimer's Disease": 5000,
             "Hepatitis B": 2200,
             "Hepatitis C": 2300,
             "Lupus": 2500,
             "Chlamydia": 1000,
             "Huntington's Disease": 3000,
             "Glaucoma": 1500,
             "Spondylosis": 1200,
             "Bronchitis": 750,
             "Sinusitis": 500,
             "Gastric Ulcer": 1200,
             "Hernia": 1000,
             "Anemia": 800,
             "Leukemia": 4000,
             "Meningitis": 1500,
             "Gingivitis": 500,
             "Tonsillitis": 600,
             "Cystic Fibrosis": 2000,
             "Vertigo": 800,
             "Sleep Apnea": 1200,
             "Hemorrhoids": 700
             // Add other diseases and prices here
         };
 
         if (diseasePrices[disease]) {
             billAmount = diseasePrices[disease];
         }
 
         // Display the bill amount
         document.getElementById('billAmount').textContent = billAmount;
 
         // Store the bill details in localStorage
         const billDetails = {
             disease: disease,
             doctor: doctorName,  // Assuming doctor name is in patientData
             appointmentTime: appointmentTime,
             billAmount: billAmount,
         };
         localStorage.setItem('billDetails', JSON.stringify(billDetails));
     });
 
     // Logout functionality
     document.getElementById('logoutBtn').addEventListener('click', function() {
         localStorage.removeItem('patientData');
         localStorage.removeItem('disease');
         localStorage.removeItem('appointmentTime');
         localStorage.removeItem('prescriptionDetails');
         localStorage.removeItem('billDetails');
         window.location.href = 'login.html';
     });
 };
 