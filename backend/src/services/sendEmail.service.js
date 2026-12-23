import dotenv from "dotenv";
import nodemailer from "nodemailer";
import { verifyAccountTemplate, forgotPasswordTemplate, ContactUsTemplate } from "../utils/emailTamplates.util.js";

dotenv.config({ quiet: true });

export const sendEmail = async (email) => {
  const port = Number(process.env.SMTP_HOST_PORT);
  const required = [process.env.SMTP_HOST, process.env.SMTP_GMAIL_SENDER_EMAIL, process.env.SMTP_GMAIL_SENDER_PASSWORD];
  if (!required.every(Boolean) || !Number.isInteger(port) || port < 1) {
    throw new Error("Email service is not configured. Check SMTP_HOST, SMTP_HOST_PORT, SMTP_GMAIL_SENDER_EMAIL, and SMTP_GMAIL_SENDER_PASSWORD.");
  }

  let message;
  if (email?.action === "verify-account") {
    message = verifyAccountTemplate(email.receiverEmail, "Verify your account", email.link);
  } else if (email?.action === "forgot-password") {
    message = forgotPasswordTemplate(email.receiverEmail, "Reset your password", email.link);
  } else if (email?.action === "contact-us") {
    message = ContactUsTemplate(email.receiverEmail, email.fullName, email.email, email.subject, email.message);
  } else {
    throw new Error("Unsupported email action");
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_GMAIL_SENDER_EMAIL,
      pass: process.env.SMTP_GMAIL_SENDER_PASSWORD,
    },
  });

  return transporter.sendMail(message);
};
