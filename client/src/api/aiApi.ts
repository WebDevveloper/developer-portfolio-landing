import { API_URL, readJsonResponse } from "./client";
import type { Language } from "../types/i18n";

type ImproveMessageResponse = {
  improvedMessage: string;
};

export async function improveMessage(comment: string, language: Language) {
  const response = await fetch(`${API_URL}/api/ai/improve-message`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ comment, language }),
  });

  return readJsonResponse<ImproveMessageResponse>(response);
}
