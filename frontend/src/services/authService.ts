import type { UserRegister, UserLogin, User  } from "../types/user"

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

const requestOptions = {
  credentials: "include" as RequestCredentials,
};

export async function login(user: UserLogin): Promise<object> {
  const response = await fetch(`${API_URL}/user/login`, {
          ...requestOptions,
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user),
        });

  if (!response.ok) {
    throw new Error("Failed to Login");
  }

  return response.json() as Promise<object>;
}

export async function register(user: UserRegister): Promise<object> {
  const response = await fetch(`${API_URL}/user/create`, {
          ...requestOptions,
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user),
        });

  if (!response.ok) {
    throw new Error("Failed to Register");
  }

  return response.json() as Promise<object>;
}

export async function logout(): Promise<object> {
  const response = await fetch(`${API_URL}/user/logout`, {
    ...requestOptions,
  });

  if (!response.ok) {
    throw new Error("Failed to logout");
  }

  return response.json() as Promise<object>;
}

export async function logged_user(): Promise<User> {
  const response = await fetch(`${API_URL}/user/logged-user`, {
    ...requestOptions,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch items");
  }

  return response.json() as Promise<User>;
}
