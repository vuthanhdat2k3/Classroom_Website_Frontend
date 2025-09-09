"use client"

import { UserList } from "@/features/auth/components/UserList"

export default function AdminPage() {

  return (
    <div className="min-h-screen flex justify-center items-start p-10 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-3xl">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        <UserList />
      </div>
    </div>
  )
}
