import { Router } from "express";
import { improveContactMessage } from "../services/aiService.js";
import { sendError } from "../utils/errorResponse.js";
import { improveMessageSchema } from "../utils/validation.js";

export const aiRouter = Router();

aiRouter.post("/improve-message", async (req, res) => {
  try {
    const { comment, language } = improveMessageSchema.parse(req.body);
    const improvedMessage = await improveContactMessage(comment, language);

    res.json({ improvedMessage });
  } catch (error) {
    sendError(res, error, "Не удалось улучшить сообщение.");
  }
});
