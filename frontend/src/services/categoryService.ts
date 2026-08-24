import type { Category } from "../types/category";
import { getCookie, getCsrfToken } from "./csrfService";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function getCategories(): Promise<Category[]> {
  await getCsrfToken();

  const csrfToken = getCookie("csrftoken");

  if (!csrfToken) {
    throw new Error("CSRF token was not found");
  }
  const response = await fetch(`${API_URL}/item/category/all`, {
    credentials: "include",
    headers: {
      "X-CSRFToken": csrfToken,
    }});

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json() as Promise<Category[]>;
}
