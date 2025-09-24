import nodemailer from "nodemailer";

export async function sendEmailService({
  to,
  subject,
  message,
  attachments = [],
} = {}) {
  // configurations
  const transporter = nodemailer.createTransport({
    host: "localhost",
    port: 587,
    secure: false,
    service: "gmail",
    auth: {
      user: "diab13052@gmail.com",
      pass: process.env.Email_pass,
    },
  });

  const emailInfo = await transporter.sendMail({
    from: '<diab13052@gmail.com>',
    to: to ? to : "",
    subject: subject ? subject : "Hello",
    html: message ? message : "",
    attachments,
  });
  if (emailInfo.accepted.length) {
    return true;
  }
  return false;
}
