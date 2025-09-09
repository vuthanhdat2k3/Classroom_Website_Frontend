"use client"

import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/store/auth"
import { useRouter } from "next/navigation"

export function LogoutButton() {
  const clearAuth = useAuthStore((s) => s.clearAuth)
  const router = useRouter()

  const handleLogout = async () => {
    try {
  await fetch("/api/logout", { method: "POST", credentials: "include" }) // xoá cookie trên server
      clearAuth() // clear Zustand state
      router.push("/auth/login")
    } catch (err) {
      console.error("Logout failed:", err)
    }
  }

  return (
    <Button variant="destructive" onClick={handleLogout}>
      Logout
    </Button>
  )
}
