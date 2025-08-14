require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const Patient = require('./models/Patient.js');
const bcrypt = require('bcrypt'); // For password hashing

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log('Connected to MongoDB Atlas');
}).catch((err) => {
    console.error('MongoDB connection error:', err.message);
});

// Route to handle registration
app.post('/register', async (req, res) => {
     try {
         const hashedPassword = await bcrypt.hash(req.body.password, 10); // Hash the password
         const newPatient = new Patient({ ...req.body, password: hashedPassword });
         await newPatient.save();
         res.status(201).json({ message: 'Patient registered successfully!' });
     } catch (error) {
         res.status(400).json({ error: error.message });
     }
 });
 
app.post('/login', async (req, res) => {
     const { email, password } = req.body;
 
     try {
         // Find user by email
         const patient = await Patient.findOne({ email });
         if (!patient) {
             return res.status(404).json({ message: 'User not found' });
         }
 
         // Compare passwords
         const isPasswordValid = await bcrypt.compare(password, patient.password);
         if (!isPasswordValid) {
             return res.status(401).json({ message: 'Invalid credentials' });
         }
 
         // If login is successful
         res.status(200).json({ message: 'Login successful', patient });
     } catch (error) {
         res.status(500).json({ error: error.message });
     }
 });

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
