export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
export async function readJsonResponse<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message = data && typeof data.error === "string" ? data.error : "Something went wrong. Please try again.";
    throw new Error(message);
  }
  return data as T;
}
