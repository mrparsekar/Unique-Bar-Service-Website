const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

async function sendEnquiryEmail(enquiry) {
  const adminEmail = process.env.NOTIFY_EMAIL || process.env.SMTP_USER;

  const mailOptions = {
    from: `"Unique Bar Service Website" <${process.env.SMTP_USER}>`,
    to: adminEmail,
    subject: `New Enquiry - ${enquiry.eventType} - ${enquiry.name}`,
    text: `
You have a new enquiry from the Unique Bar Service website:

Name: ${enquiry.name}
Email: ${enquiry.email}
Phone: ${enquiry.phone}
Event Type: ${enquiry.eventType}
Date & Location: ${enquiry.dateLocation || "Not specified"}
Guests: ${enquiry.guests || "Not specified"}

Message:
${enquiry.message || "No additional message"}

---
This email was sent automatically by the website backend.
`
  };

  await transporter.sendMail(mailOptions);
}

module.exports = { sendEnquiryEmail };
