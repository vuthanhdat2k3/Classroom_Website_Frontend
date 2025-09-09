import { RegisterForm } from "../types/register";

export async function registerApi(data: RegisterForm) {
    const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.message || "Register failed")
      }
      return res.json()
}