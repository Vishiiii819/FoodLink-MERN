const nodemailer = require('nodemailer');

function createTransporter() {
  const user = process.env.SMTP_USER || process.env.EMAIL_USER;
  const pass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
  if (!user || !pass) return null;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user, pass }
  });
}

async function sendClaimNotification(donation, ngo) {
  const transporter = createTransporter();
  if (!transporter) return { sent: false, reason: 'SMTP is not configured.' };

  const message = [
    `Hello ${donation.donorName},`,
    '',
    `${ngo.organizationName} has accepted your FoodLink donation.`,
    `Food: ${donation.foodName}`,
    `Quantity: ${donation.quantity} ${donation.unit}`,
    `Pickup: ${donation.pickupDate} at ${donation.pickupTime}`,
    `NGO contact: ${ngo.contactName}`,
    `NGO email: ${ngo.email}`,
    `NGO phone: ${ngo.phone}`,
    '',
    'Please contact the NGO to confirm the pickup details.',
    'FoodLink'
  ].join('\n');

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER || process.env.EMAIL_USER,
      to: donation.donorEmail,
      subject: 'Your FoodLink donation has been accepted',
      text: message
    });
    return { sent: true };
  } catch (error) {
    process.stderr.write(`Email notification failed: ${error.message}\n`);
    return { sent: false, reason: 'Email delivery failed.' };
  }
}

module.exports = { sendClaimNotification };
