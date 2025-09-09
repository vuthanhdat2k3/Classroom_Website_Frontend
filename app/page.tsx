"use client"

import { useAuthStore } from "@/store/auth"
import { Button } from "@/components/ui/button"
import { LogoutButton } from "@/components/logout-button"

export default function HomePage() {
  const { user, isAuthenticated, clearAuth } = useAuthStore()

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Welcome</h1>
      {isAuthenticated ? (
        <div>
          <p className="mb-2">Hello, {user?.name} 👋</p>
          <LogoutButton/>
        </div>
      ) : (
        <p>You are not logged in.</p>
      )}
    </div>
  )
}
