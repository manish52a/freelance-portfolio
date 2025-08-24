// Import necessary packages
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const nodemailer = require('nodemailer');

// Create an Express application
const app = express();
const port = 3000; // You can use any port

// Middleware to handle CORS (Cross-Origin Resource Sharing)
app.use(cors());

// Middleware to parse incoming request bodies
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// API endpoint for handling form submissions
app.post('/send-email', (req, res) => {
    // Destructure form data from the request body
    const { name, email, company, service, message } = req.body;

    // IMPORTANT: Configure the email transporter using your Gmail account
    // You MUST generate an "App Password" for this to work.
    // See instructions here: https://support.google.com/accounts/answer/185833
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'manishbavne2703@gmail.com', // Your Gmail address
            pass: 'tots utxv rcss kwtg'       // Your 16-digit App Password from Google
        }
    });

    // Email content setup
    const mailOptions = {
        from: `"${name}" <${email}>`, // Sender's name and email
        to: 'manishbavne2703@gmail.com',  // Your receiving email address
        subject: `New Portfolio Inquiry: ${service}`, // Subject line
        // A beautifully formatted HTML email body
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <h2 style="color: #a78bfa;">New Project Inquiry</h2>
                <p>You have received a new message from your portfolio contact form.</p>
                <hr style="border: 0; border-top: 1px solid #eee;">
                <h3 style="color: #555;">Client Details:</h3>
                <ul>
                    <li><strong>Name:</strong> ${name}</li>
                    <li><strong>Email:</strong> ${email}</li>
                    <li><strong>Company:</strong> ${company || 'Not provided'}</li>
                    <li><strong>Service of Interest:</strong> ${service}</li>
                </ul>
                <h3 style="color: #555;">Message:</h3>
                <p style="background-color: #f9f9f9; border-left: 4px solid #a78bfa; padding: 15px;">
                    ${message}
                </p>
                <hr style="border: 0; border-top: 1px solid #eee;">
                <p style="font-size: 0.9em; color: #888;">This email was sent from your portfolio website.</p>
            </div>
        `
    };

    // Send the email
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Error sending email:', error);
            return res.status(500).send({ success: false, message: 'Something went wrong.' });
        }
        console.log('Email sent: ' + info.response);
        res.status(200).send({ success: true, message: 'Your message has been sent successfully!' });
    });
});

// Start the server and listen on the specified port
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
