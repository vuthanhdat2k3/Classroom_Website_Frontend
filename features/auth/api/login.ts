import { LoginForm } from "../types/login"

export async function loginApi(data: LoginForm) {
  const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify(data),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.message || "Login failed")
  }
  return res.json()
}