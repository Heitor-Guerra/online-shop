import type { CreateOrderRequest } from "../types/order";
import { getCookie, getCsrfToken } from "./csrfService";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function createOrder(order: CreateOrderRequest): Promise<object> {
  await getCsrfToken();

  const csrfToken = getCookie("csrftoken");

  if (!csrfToken) {
    throw new Error("CSRF token was not found");
  }
  const response = await fetch(`${API_URL}/order/create`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: JSON.stringify(order),
  });

  if (!response.ok) {
    throw new Error("Failed to create order");
  }

  return response.json() as Promise<object>;
}
