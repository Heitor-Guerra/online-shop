import type { Item } from "../types/item"

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function getItems(): Promise<Item[]> {
  const response = await fetch(`${API_URL}/item/available`);

  if (!response.ok) {
    throw new Error("Failed to fetch items");
  }

  return response.json() as Promise<Item[]>;
}

export async function searchItems(search:string): Promise<Item[]> {
  const response = await fetch(`${API_URL}/item/search/${search}`);

  if (!response.ok) {
    throw new Error("Failed to fetch items");
  }

  return response.json() as Promise<Item[]>;
}


export async function getItemsInCategory(id: number): Promise<Item[]> {
  const response = await fetch(`${API_URL}/item/category/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json() as Promise<Item[]>;
}
