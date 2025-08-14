// // Simulating a database of diseases and doctors
// const diseasesAndDoctors = {
//     "Asthma": ["Dr. John", "Dr. Alice", "Dr. Robert"],
//     "Diabetes": ["Dr. Helen", "Dr. David", "Dr. Nancy"],
//     "Influenza": ["Dr. Emma", "Dr. Sarah", "Dr. Michael"],
//     "Hypertension": ["Dr. Brian", "Dr. Jessica", "Dr. Daniel"],
//     "Migraine": ["Dr. Linda", "Dr. Kevin", "Dr. Edward"],
//     "Arthritis": ["Dr. Tom", "Dr. Olivia", "Dr. Monica"],
//     "Cancer": ["Dr. William", "Dr. Grace", "Dr. Sam"],
//     "Chronic Obstructive Pulmonary Disease (COPD)": ["Dr. Jennifer", "Dr. Frank", "Dr. Lily"],
//     "Heart Disease": ["Dr. Martin", "Dr. Nancy", "Dr. Arthur"],
//     "Anxiety": ["Dr. George", "Dr. Claire", "Dr. Steven"],
//     "Depression": ["Dr. Megan", "Dr. Adam", "Dr. Sophie"],
//     "Stroke": ["Dr. George", "Dr. Natalie", "Dr. John"],
//     "Pneumonia": ["Dr. Lisa", "Dr. Peter", "Dr. Alicia"],
//     "Tuberculosis": ["Dr. Max", "Dr. Sarah", "Dr. Gary"],
//     "HIV/AIDS": ["Dr. Charles", "Dr. Alice", "Dr. Zane"],
//     "Epilepsy": ["Dr. Isabella", "Dr. Andrew", "Dr. Marcus"],
//     "Chronic Kidney Disease": ["Dr. Jacob", "Dr. Rachel", "Dr. Patricia"],
//     "Obesity": ["Dr. Sofia", "Dr. Henry", "Dr. Tessa"],
//     "Gastroenteritis": ["Dr. Nicole", "Dr. Olivia", "Dr. David"],
//     "Gout": ["Dr. Simon", "Dr. Rita", "Dr. Ella"],
//     "Endometriosis": ["Dr. Naomi", "Dr. Mary", "Dr. Thomas"],
//     "Psoriasis": ["Dr. Deborah", "Dr. Isaac", "Dr. Daniel"],
//     "Eczema": ["Dr. Joshua", "Dr. Felix", "Dr. Holly"],
//     "Astigmatism": ["Dr. Sandra", "Dr. Charlie", "Dr. Eva"],
//     "Celiac Disease": ["Dr. Brian", "Dr. Linda", "Dr. Carla"],
//     "Rheumatoid Arthritis": ["Dr. Linda", "Dr. Nathan", "Dr. Valerie"],
//     "Multiple Sclerosis": ["Dr. Emma", "Dr. Franklin", "Dr. Lisa"],
//     "Sickle Cell Disease": ["Dr. Isaac", "Dr. Sean", "Dr. Erica"],
//     "Osteoporosis": ["Dr. Nancy", "Dr. Michael", "Dr. Patricia"],
//     "Parkinson's Disease": ["Dr. Alan", "Dr. James", "Dr. William"],
//     "Alzheimer's Disease": ["Dr. Diana", "Dr. Matthew", "Dr. Claire"],
//     "Tuberculosis": ["Dr. Emily", "Dr. Gabriel", "Dr. Peter"],
//     "Pneumonia": ["Dr. George", "Dr. Amanda", "Dr. Leo"],
//     "Hepatitis B": ["Dr. Ronald", "Dr. Sarah", "Dr. Alice"],
//     "Hepatitis C": ["Dr. Timothy", "Dr. Daniel", "Dr. Julie"],
//     "Lupus": ["Dr. Steve", "Dr. Chloe", "Dr. Sophie"],
//     "Chlamydia": ["Dr. Laura", "Dr. Anthony", "Dr. Megan"],
//     "Huntington's Disease": ["Dr. Nicholas", "Dr. Rachael", "Dr. Joseph"],
//     "Glaucoma": ["Dr. Colin", "Dr. John", "Dr. Audrey"],
//     "Spondylosis": ["Dr. Beverly", "Dr. Keith", "Dr. Anna"],
//     "Bronchitis": ["Dr. Hugo", "Dr. Catherine", "Dr. Kyle"],
//     "Sinusitis": ["Dr. Lisa", "Dr. Darren", "Dr. Emily"],
//     "Gastric Ulcer": ["Dr. Richard", "Dr. Maya", "Dr. Emma"],
//     "Hernia": ["Dr. Daniel", "Dr. Steve", "Dr. Nancy"],
//     "Anemia": ["Dr. Emma", "Dr. Henry", "Dr. Jessica"],
//     "Leukemia": ["Dr. Laura", "Dr. David", "Dr. Richard"],
//     "Meningitis": ["Dr. Louis", "Dr. Philip", "Dr. Naomi"],
//     "Gingivitis": ["Dr. Ben", "Dr. Sarah", "Dr. William"],
//     "Tonsillitis": ["Dr. Lucy", "Dr. Evan", "Dr. Mark"],
//     "Cystic Fibrosis": ["Dr. Ethan", "Dr. Naomi", "Dr. Rick"],
//     "Vertigo": ["Dr. Diana", "Dr. Olivia", "Dr. Lucas"],
//     "Sleep Apnea": ["Dr. Omar", "Dr. Sherry", "Dr. Dylan"],
//     "Hemorrhoids": ["Dr. Robert", "Dr. Karen", "Dr. Philip"]
// };

// const availableTimes = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

// // Fetch the patient data from localStorage or redirect to login if no data is found
// window.onload = function() {
//     for (const disease in diseasesAndDoctors) {
//         const option = document.createElement('option');
//         option.value = disease;
//         option.textContent = disease;
//         diseaseSelect.appendChild(option);
//     }
//     const patientData = JSON.parse(localStorage.getItem('patientData'));

//     if (!patientData) {
//         window.location.href = 'login.html';
//         return;
//     }

//     // Display the patient details
//     document.getElementById('patientName').textContent = patientData.fullName;
//     document.getElementById('patientEmail').textContent = patientData.email;
//     document.getElementById('patientPhone').textContent = patientData.phone;
//     document.getElementById('patientAge').textContent = patientData.age;
//     document.getElementById('patientGender').textContent = patientData.gender;

//     // Handle appointment generation
//     document.getElementById('generateAppointment').addEventListener('click', function() {
//         const diseaseSelect = document.getElementById('disease');
//         const selectedDisease = diseaseSelect.value;
//         const doctors = diseasesAndDoctors[selectedDisease];

//         if (doctors) {
//             const randomDoctor = doctors[Math.floor(Math.random() * doctors.length)];
//             const randomTime = availableTimes[Math.floor(Math.random() * availableTimes.length)];

//             const appointmentDetails = `
//                 <h4>Appointment Scheduled</h4>
//                 <p><strong>Disease:</strong> ${selectedDisease}</p>
//                 <p><strong>Doctor:</strong> ${randomDoctor}</p>
//                 <p><strong>Time:</strong> ${randomTime}</p>
//             `;
//             const appointmentDiv = document.getElementById('appointmentDetails');
//             appointmentDiv.innerHTML = appointmentDetails;
//             appointmentDiv.style.display = 'block';
//         }
//         else {
//             alert("Please select a valid disease");
//         }
//     });
// };

// // Handle photo upload
// function uploadPhoto(event) {
//     const photoPreview = document.getElementById('photo-preview');
//     const file = event.target.files[0];
//     const reader = new FileReader();

//     reader.onload = function(e) {
//         photoPreview.src = e.target.result;
//     };

//     reader.readAsDataURL(file);
// }

// // Logout functionality
// document.getElementById('logoutBtn').addEventListener('click', function() {
//     // Clear stored patient data from localStorage
//     localStorage.removeItem('patientData');
    
//     // Redirect to login page
//     window.location.href = 'login.html';
// });

// Simulating a database of diseases and doctors
const diseasesAndDoctors = {
    "Asthma": ["Dr. John", "Dr. Alice", "Dr. Robert"],
    "Diabetes": ["Dr. Helen", "Dr. David", "Dr. Nancy"],
    "Influenza": ["Dr. Emma", "Dr. Sarah", "Dr. Michael"],
    "Hypertension": ["Dr. Brian", "Dr. Jessica", "Dr. Daniel"],
    "Migraine": ["Dr. Linda", "Dr. Kevin", "Dr. Edward"],
    "Arthritis": ["Dr. Tom", "Dr. Olivia", "Dr. Monica"],
    "Cancer": ["Dr. William", "Dr. Grace", "Dr. Sam"],
    "Chronic Obstructive Pulmonary Disease (COPD)": ["Dr. Jennifer", "Dr. Frank", "Dr. Lily"],
    "Heart Disease": ["Dr. Martin", "Dr. Nancy", "Dr. Arthur"],
    "Anxiety": ["Dr. George", "Dr. Claire", "Dr. Steven"],
    "Depression": ["Dr. Megan", "Dr. Adam", "Dr. Sophie"],
    "Stroke": ["Dr. George", "Dr. Natalie", "Dr. John"],
    "Pneumonia": ["Dr. Lisa", "Dr. Peter", "Dr. Alicia"],
    "Tuberculosis": ["Dr. Max", "Dr. Sarah", "Dr. Gary"],
    "HIV/AIDS": ["Dr. Charles", "Dr. Alice", "Dr. Zane"],
    "Epilepsy": ["Dr. Isabella", "Dr. Andrew", "Dr. Marcus"],
    "Chronic Kidney Disease": ["Dr. Jacob", "Dr. Rachel", "Dr. Patricia"],
    "Obesity": ["Dr. Sofia", "Dr. Henry", "Dr. Tessa"],
    "Gastroenteritis": ["Dr. Nicole", "Dr. Olivia", "Dr. David"],
    "Gout": ["Dr. Simon", "Dr. Rita", "Dr. Ella"],
    "Endometriosis": ["Dr. Naomi", "Dr. Mary", "Dr. Thomas"],
    "Psoriasis": ["Dr. Deborah", "Dr. Isaac", "Dr. Daniel"],
    "Eczema": ["Dr. Joshua", "Dr. Felix", "Dr. Holly"],
    "Astigmatism": ["Dr. Sandra", "Dr. Charlie", "Dr. Eva"],
    "Celiac Disease": ["Dr. Brian", "Dr. Linda", "Dr. Carla"],
    "Rheumatoid Arthritis": ["Dr. Linda", "Dr. Nathan", "Dr. Valerie"],
    "Multiple Sclerosis": ["Dr. Emma", "Dr. Franklin", "Dr. Lisa"],
    "Sickle Cell Disease": ["Dr. Isaac", "Dr. Sean", "Dr. Erica"],
    "Osteoporosis": ["Dr. Nancy", "Dr. Michael", "Dr. Patricia"],
    "Parkinson's Disease": ["Dr. Alan", "Dr. James", "Dr. William"],
    "Alzheimer's Disease": ["Dr. Diana", "Dr. Matthew", "Dr. Claire"],
    "Tuberculosis": ["Dr. Emily", "Dr. Gabriel", "Dr. Peter"],
    "Pneumonia": ["Dr. George", "Dr. Amanda", "Dr. Leo"],
    "Hepatitis B": ["Dr. Ronald", "Dr. Sarah", "Dr. Alice"],
    "Hepatitis C": ["Dr. Timothy", "Dr. Daniel", "Dr. Julie"],
    "Lupus": ["Dr. Steve", "Dr. Chloe", "Dr. Sophie"],
    "Chlamydia": ["Dr. Laura", "Dr. Anthony", "Dr. Megan"],
    "Huntington's Disease": ["Dr. Nicholas", "Dr. Rachael", "Dr. Joseph"],
    "Glaucoma": ["Dr. Colin", "Dr. John", "Dr. Audrey"],
    "Spondylosis": ["Dr. Beverly", "Dr. Keith", "Dr. Anna"],
    "Bronchitis": ["Dr. Hugo", "Dr. Catherine", "Dr. Kyle"],
    "Sinusitis": ["Dr. Lisa", "Dr. Darren", "Dr. Emily"],
    "Gastric Ulcer": ["Dr. Richard", "Dr. Maya", "Dr. Emma"],
    "Hernia": ["Dr. Daniel", "Dr. Steve", "Dr. Nancy"],
    "Anemia": ["Dr. Emma", "Dr. Henry", "Dr. Jessica"],
    "Leukemia": ["Dr. Laura", "Dr. David", "Dr. Richard"],
    "Meningitis": ["Dr. Louis", "Dr. Philip", "Dr. Naomi"],
    "Gingivitis": ["Dr. Ben", "Dr. Sarah", "Dr. William"],
    "Tonsillitis": ["Dr. Lucy", "Dr. Evan", "Dr. Mark"],
    "Cystic Fibrosis": ["Dr. Ethan", "Dr. Naomi", "Dr. Rick"],
    "Vertigo": ["Dr. Diana", "Dr. Olivia", "Dr. Lucas"],
    "Sleep Apnea": ["Dr. Omar", "Dr. Sherry", "Dr. Dylan"],
    "Hemorrhoids": ["Dr. Robert", "Dr. Karen", "Dr. Philip"]
    //Add the rest of your diseases and doctors here...
};

window.onload = function() {
    const diseaseSelect = document.getElementById('disease');

    // Populate the dropdown with diseases
    for (const disease in diseasesAndDoctors) {
        const option = document.createElement('option');
        option.value = disease;
        option.textContent = disease;
        diseaseSelect.appendChild(option);
    }

    // Handle the patient data and appointment generation (the rest of the code remains the same)
    const patientData = JSON.parse(localStorage.getItem('patientData'));

    if (!patientData) {
        window.location.href = 'login.html';
        return;
    }

    // Display the patient details
    document.getElementById('patientName').textContent = patientData.fullName;
    document.getElementById('patientEmail').textContent = patientData.email;
    document.getElementById('patientPhone').textContent = patientData.phone;
    document.getElementById('patientAge').textContent = patientData.age;
    document.getElementById('patientGender').textContent = patientData.gender;

    // Handle appointment generation
    document.getElementById('generateAppointment').addEventListener('click', function() {
        const selectedDisease = diseaseSelect.value;
        const doctors = diseasesAndDoctors[selectedDisease];

        if (doctors) {
            const randomDoctor = doctors[Math.floor(Math.random() * doctors.length)];
            const randomTime = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"][Math.floor(Math.random() * 5)];

            const appointmentDetails = `
                <h4>Appointment Scheduled</h4>
                <p><strong>Disease:</strong> ${selectedDisease}</p>
                <p><strong>Doctor:</strong> ${randomDoctor}</p>
                <p><strong>Time:</strong> ${randomTime}</p>
            `;
            const appointmentDiv = document.getElementById('appointmentDetails');
            appointmentDiv.innerHTML = appointmentDetails;
            appointmentDiv.style.display = 'block';
            localStorage.setItem('doctorName', randomDoctor);  // Store the doctor name
            localStorage.setItem('disease', selectedDisease);
            localStorage.setItem('appointmentTime', randomTime);
        } else {
            alert("Please select a valid disease");
        }
    });
};
// Handle photo upload
function uploadPhoto(event) {
    const photoPreview = document.getElementById('photo-preview');
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = function(e) {
        photoPreview.src = e.target.result;
    };

    reader.readAsDataURL(file);
}

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', function() {
    // Clear stored patient data from localStorage
    localStorage.removeItem('patientData');
    
    // Redirect to login page
    window.location.href = 'login.html';
});
