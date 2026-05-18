const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Handle form submission
app.post('/submit-form', (req, res) => {
    const { name, email, message } = req.body;
    
    // In a real app, you would save this to a database or send an email.
    console.log(`New Message Received from ${name} (${email}): ${message}`);
    
    // Send a response back to the user
    res.send(`<h1>Thank you, ${name}!</h1><p>Your message has been received.</p><a href="http://127.0.0.1:5500/index.html">Go Back</a>`);
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});