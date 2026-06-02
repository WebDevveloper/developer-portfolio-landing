import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Имя должно содержать минимум 2 символа.")
    .max(80, "Имя слишком длинное."),
  phone: z
    .string()
    .trim()
    .min(5, "Телефон обязателен.")
    .max(40, "Телефон слишком длинный."),
  email: z
    .string()
    .trim()
    .email("Введите корректный email.")
    .max(120, "Email слишком длинный."),
  comment: z
    .string()
    .trim()
    .min(10, "Комментарий должен содержать минимум 10 символов.")
    .max(3000, "Комментарий слишком длинный."),
});

export const improveMessageSchema = z.object({
  comment: z
    .string()
    .trim()
    .min(5, "Напишите сообщение перед использованием AI-помощника.")
    .max(3000, "Сообщение слишком длинное."),
  language: z.enum(["ru", "en"]).default("ru"),
});
