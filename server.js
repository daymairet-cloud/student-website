const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static(__dirname));

// Handle Sign-Up Requests
app.post('/signup', (req, res) => {
    const { username, password } = req.body;
    const csvFilePath = path.join(__dirname, 'password_username.csv');

    let csvData = '';
    if (fs.existsSync(csvFilePath)) {
        csvData = fs.readFileSync(csvFilePath, 'utf8');
    }

    // Check if the username already exists in the CSV file
    const lines = csvData.split('\n');
    const userExists = lines.some(line => {
        const existingUser = line.split(',')[0];
        return existingUser.trim() === username.trim();
    });

    if (userExists) {
        return res.json({ success: false, message: "Username already in the system, choose another one." });
    }

    // Append the new username and password to the CSV file
    const newRecord = `${username},${password}\n`;
    fs.appendFileSync(csvFilePath, newRecord, 'utf8');

    return res.json({ success: true, message: "Account created successfully!" });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
