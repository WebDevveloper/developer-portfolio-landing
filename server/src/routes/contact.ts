import { Router } from "express";
import { sendContactEmails } from "../services/mailService.js";
import { sendError } from "../utils/errorResponse.js";
import { contactSchema } from "../utils/validation.js";

export const contactRouter = Router();

contactRouter.post("/", async (req, res) => {
  try {
    const data = contactSchema.parse(req.body);

    await sendContactEmails(data);

    res.json({
      message: "Сообщение успешно отправлено. Копия письма отправлена на ваш email.",
    });
  } catch (error) {
    sendError(res, error, "Не удалось отправить сообщение.");
  }
});
