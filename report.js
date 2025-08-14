// Retrieve patient details from localStorage
const patientData = JSON.parse(localStorage.getItem('patientData'));
const disease = localStorage.getItem('disease');
const doctor = localStorage.getItem('doctorName') || "Not Assigned";
const appointmentTime = localStorage.getItem('appointmentTime');
const prescriptionDetails = JSON.parse(localStorage.getItem('prescriptionDetails'));
const billDetails = JSON.parse(localStorage.getItem('billDetails'));

// Function to generate AI-powered medical report
function generateReport() {
    const userInput = document.getElementById("userInput").value;
    if (!userInput) {
        alert("Please enter some symptoms to generate the report.");
        return;
    }

    // Generate AI-powered report
    const generatedReport = `
    🏥 Medical Report for ${patientData.fullName}   
    Patient Details: 
    - Name: ${patientData.fullName}  
    - Doctor Assigned: Dr. ${doctor}  
    - Appointment Time: ${appointmentTime}  
    - Disease Diagnosed: ${disease}  
    Symptoms Reported: 
    The patient has been experiencing **${userInput}** along with other common symptoms associated with ${disease}. 
    Medical Evaluation:
    After thorough diagnosis and examination, Dr. ${doctor} has identified that the patient requires specialized treatment based on their condition. 
    Treatment Plan:
    
    The recommended treatment includes:
    - Medication: ${prescriptionDetails ? prescriptionDetails.prescription : "Prescribed medication as per condition."}
    - Lifestyle Changes: Sufficient rest and avoiding stress-inducing factors.  
    Billing Details:
    - Total Amount: $${billDetails ? billDetails.billAmount : "Pending"}  
    - Billing Status: Paid/Unpaid (Update as required).  
    Patient Journey Summary:  
    ${patientData.fullName} first consulted  ${doctor} due to ${userInput}.  
    After diagnosis, it was determined that the patient suffered from ${disease}, requiring immediate care and follow-ups.  
    The patient was prescribed ${prescriptionDetails ? prescriptionDetails.prescription : "medication"} and advised for regular checkups.  
    The journey has been closely monitored, ensuring improvements in health. 
    Next Steps & Recommendations: 
    - Continue medications as per prescription.  
    - Follow up with Dr. ${doctor} on the next scheduled visit.  
    - Immediate medical attention if symptoms worsen.  
    
    Conclusion:  
    This report outlines the complete medical history, evaluation, and treatment of ${patientData.fullName}, ensuring a well-structured healthcare process.  
    `;

    // Display generated report
    document.getElementById("reportContent").textContent = generatedReport;
    document.getElementById("reportSection").style.display = "block";
}

// Function to download report as PDF
function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.text("Medical Report", 80, 20);

    doc.setFont("helvetica", "normal");
    const reportText = document.getElementById("reportContent").textContent;
    const splitText = doc.splitTextToSize(reportText, 180);
    doc.text(splitText, 10, 30);

    doc.save("Medical_Report.pdf");
}
