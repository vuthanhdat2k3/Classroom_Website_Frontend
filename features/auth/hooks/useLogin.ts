import { useAuthStore } from "@/store/auth";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { LoginForm } from "../types/login";
import { loginApi } from "../api/login";

export function useLoginMutation() {
    const { setAuth } = useAuthStore()
    const router = useRouter()

    return useMutation({
        mutationFn: loginApi,
        onSuccess: (data) => {
        setAuth(data.user, data.token)
        router.push("/")
        },
        onError: (err: any) => {
        alert(`❌ ${err.message}`)
        },
    })
}