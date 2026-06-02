import nodemailer from "nodemailer";
import type { ContactFormData } from "../types/contact.js";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatTextForHtml(value: string) {
  return escapeHtml(value).replaceAll("\n", "<br />");
}

function getTransporter() {
  const requiredValues = [
    process.env.SMTP_HOST,
    process.env.SMTP_PORT,
    process.env.SMTP_USER,
    process.env.SMTP_PASS,
  ];

  if (requiredValues.some((value) => !value)) {
    throw new Error("Email service is not configured.");
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function buildOwnerMessage(data: ContactFormData) {
  return `
    <h2>Новая заявка с сайта-портфолио</h2>
    <p><strong>Имя:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Телефон:</strong> ${escapeHtml(data.phone)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Комментарий:</strong></p>
    <p>${formatTextForHtml(data.comment)}</p>
  `;
}

function buildUserCopy(data: ContactFormData) {
  return `
    <h2>Спасибо за сообщение!</h2>
    <p>Здравствуйте, ${escapeHtml(data.name)}.</p>
    <p>Я получил ваше сообщение и постараюсь ответить в ближайшее время.</p>
    <p><strong>Копия вашего сообщения:</strong></p>
    <p>${formatTextForHtml(data.comment)}</p>
  `;
}

export async function sendContactEmails(data: ContactFormData) {
  const transporter = getTransporter();

  const ownerEmail = process.env.OWNER_EMAIL;
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;

  if (!ownerEmail || !from) {
    throw new Error("Email recipients are not configured.");
  }

  await transporter.sendMail({
    from,
    to: ownerEmail,
    replyTo: data.email,
    subject: `Новая заявка от ${data.name}`,
    html: buildOwnerMessage(data),
  });

  await transporter.sendMail({
    from,
    to: data.email,
    subject: "Копия вашего сообщения",
    html: buildUserCopy(data),
  });
}
