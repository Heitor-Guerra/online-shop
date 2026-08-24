import type { UserRegister, UserLogin, User  } from "../types/user"
import { getCookie, getCsrfToken } from "./csrfService";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function login(user: UserLogin): Promise<object> {
  await getCsrfToken();

  const csrfToken = getCookie("csrftoken");

  if (!csrfToken) {
    throw new Error("CSRF token was not found");
  }
  const response = await fetch(`${API_URL}/user/login`, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken,
          },
          body: JSON.stringify(user),
        });

  if (!response.ok) {
    throw new Error("Failed to Login");
  }

  return response.json() as Promise<object>;
}

export async function register(user: UserRegister): Promise<object> {
  await getCsrfToken();

  const csrfToken = getCookie("csrftoken");

  if (!csrfToken) {
    throw new Error("CSRF token was not found");
  }

  const response = await fetch(`${API_URL}/user/create`, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken,
          },
          body: JSON.stringify(user),
        });

  if (!response.ok) {
    throw new Error("Failed to Register");
  }

  return response.json() as Promise<object>;
}

export async function logout(): Promise<object> {
  await getCsrfToken();

  const csrfToken = getCookie("csrftoken");

  if (!csrfToken) {
    throw new Error("CSRF token was not found");
  }
  const response = await fetch(`${API_URL}/user/logout`, {
    credentials: "include",
    method: "GET",
    headers: {
      "X-CSRFToken": csrfToken,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to logout");
  }

  return response.json() as Promise<object>;
}

export async function logged_user(): Promise<User> {
  await getCsrfToken();

  const csrfToken = getCookie("csrftoken");

  if (!csrfToken) {
    throw new Error("CSRF token was not found");
  }
  const response = await fetch(`${API_URL}/user/logged-user`, {
    credentials: "include",
    method: "GET",
    headers: {
      "X-CSRFToken": csrfToken,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch items");
  }

  return response.json() as Promise<User>;
}
