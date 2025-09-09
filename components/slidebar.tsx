"use client"

import Link from "next/link"
import { Home, User, Settings, LogIn, LogOut } from "lucide-react"
import { useAuthStore } from "@/store/auth"
import { useRouter } from "next/navigation"

const sidebarItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/auth/login", label: "Login", icon: LogIn },
  { href: "/auth/register", label: "Register", icon: User },
  { href: "/admin", label: "Admin", icon: User },
]

export function Sidebar() {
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
    <aside className="h-screen w-64 bg-white dark:bg-gray-900 border-r p-4 flex flex-col">
      <h1 className="text-xl font-bold mb-6">My App</h1>
      <nav className="flex flex-col gap-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}

        {/* Nút Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 text-left"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </nav>
    </aside>
  )
}
