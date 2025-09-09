"use client"

import { useMutation } from "@tanstack/react-query"
import { useAuthStore } from "@/store/auth"
import { useRouter } from "next/navigation"
import type { RegisterForm } from "@/features/auth/types/register"
import { registerApi } from "../api/register"

export function useRegisterMutation() {
  const { setAuth } = useAuthStore()
  const router = useRouter()

  return useMutation({
    mutationFn: registerApi,
    onSuccess: (data) => {
      setAuth(data.user, data.token)
      router.push("/")
    },
    onError: (err: any) => {
      alert(`❌ ${err.message}`)
    },
  })
}
