const nodemailer = require('nodemailer');

// Replace with your email config (use test accounts or environment variables for security)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'YOUR_EMAIL@gmail.com',
    pass: 'YOUR_PASSWORD',
  },
});

const mailOptions = {
  from: 'YOUR_EMAIL@gmail.com',
  to: 'YOUR_EMAIL@gmail.com',
  subject: 'Test Email from Node.js',
  text: 'Hello! This is a test email sent from Node.js',
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log(error);
  }
  console.log('Email sent:', info.response);
});
