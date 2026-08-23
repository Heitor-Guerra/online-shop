import type { Category } from "../types/category";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/item/category/all`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json() as Promise<Category[]>;
}
