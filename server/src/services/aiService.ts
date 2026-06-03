const MISTRAL_API_URL = "https://api.mistral.ai/v1/chat/completions";

type ImproveLanguage = "ru" | "en";

type MistralSuccessResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
};

type MistralErrorResponse = {
  message?: string;
  error?: {
    message?: string;
  };
};

function buildSystemPrompt(language: ImproveLanguage) {
  if (language === "en") {
    return [
      "You improve short contact form messages for a developer portfolio.",
      "Turn a rough note into a clear, polite project or hiring request.",
      "Keep the meaning, do not invent facts.",
      "Return only the improved message in English.",
    ].join(" ");
  }

  return [
    "Ты улучшаешь короткие сообщения из контактной формы на сайте разработчика.",
    "Преврати сырой комментарий в понятное и вежливое описание проекта или вакансии.",
    "Сохрани смысл, не выдумывай факты.",
    "Верни только улучшенное сообщение на русском языке.",
  ].join(" ");
}

function getErrorMessage(data: unknown) {
  const errorData = data as MistralErrorResponse | null;

  return (
    errorData?.message ||
    errorData?.error?.message ||
    "AI service returned an error."
  );
}

function getAssistantAnswer(data: unknown) {
  const responseData = data as MistralSuccessResponse | null;

  return responseData?.choices?.[0]?.message?.content;
}

export async function improveContactMessage(
  comment: string,
  language: ImproveLanguage,
) {
  if (!process.env.MISTRAL_API_KEY) {
    throw new Error("AI helper is not configured.");
  }

  const response = await fetch(MISTRAL_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.MISTRAL_MODEL || "mistral-small-latest",
      messages: [
        {
          role: "system",
          content: buildSystemPrompt(language),
        },
        {
          role: "user",
          content: comment,
        },
      ],
    }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(getErrorMessage(data));
  }

  const improvedMessage = getAssistantAnswer(data);

  if (!improvedMessage) {
    throw new Error("AI service returned an empty response.");
  }

  return improvedMessage.trim();
}