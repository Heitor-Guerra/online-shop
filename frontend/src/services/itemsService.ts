import type { Item } from "../types/item"
import { getCookie, getCsrfToken } from "./csrfService";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function getItems(): Promise<Item[]> {
  await getCsrfToken();

  const csrfToken = getCookie("csrftoken");

  if (!csrfToken) {
    throw new Error("CSRF token was not found");
  }

  const response = await fetch(`${API_URL}/item/available`, {
    credentials: "include",
    method: "GET",
    headers: {
      "X-CSRFToken": csrfToken,
    },});

  if (!response.ok) {
    throw new Error("Failed to fetch items");
  }

  return response.json() as Promise<Item[]>;
}

export async function searchItems(search: string): Promise<Item[]> {
  await getCsrfToken();

  const csrfToken = getCookie("csrftoken");

  if (!csrfToken) {
    throw new Error("CSRF token was not found");
  }

  const response = await fetch(`${API_URL}/item/search/${search}`, {
    credentials: "include",
    method: "GET",
    headers: {
      "X-CSRFToken": csrfToken,
    },});

  if (!response.ok) {
    throw new Error("Failed to fetch items");
  }

  return response.json() as Promise<Item[]>;
}


export async function getItemsInCategory(id: number): Promise<Item[]> {
  await getCsrfToken();

  const csrfToken = getCookie("csrftoken");

  if (!csrfToken) {
    throw new Error("CSRF token was not found");
  }

  const response = await fetch(`${API_URL}/item/category/${id}`, {
    credentials: "include",
    method: "GET",
    headers: {
      "X-CSRFToken": csrfToken,
    },});

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json() as Promise<Item[]>;
}
