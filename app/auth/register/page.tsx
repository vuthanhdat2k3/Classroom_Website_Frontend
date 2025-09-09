"use client"

import { RegisterForm } from "@/features/auth/components/RegisterForm"

export default function RegisterPage() {

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md rounded-xl bg-white dark:bg-gray-800 shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">Register</h1>
        <RegisterForm />
      </div>
    </div>
  )
}
