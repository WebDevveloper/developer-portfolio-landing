import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function main() {
  await transporter.verify();
  console.log("SMTP connection is ready");

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.OWNER_EMAIL,
    subject: "SMTP test",
    text: "SMTP works.",
  });

  console.log("Test email sent");
}

main().catch((error) => {
  console.error(error);
});