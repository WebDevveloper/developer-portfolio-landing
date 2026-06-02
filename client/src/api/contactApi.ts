import type { ContactFormData } from "../types/contact";
import { API_URL, readJsonResponse } from "./client";
type ContactResponse = { message: string };
export async function sendContactForm(data: ContactFormData) {
  const response = await fetch(`${API_URL}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  return readJsonResponse<ContactResponse>(response);
}
