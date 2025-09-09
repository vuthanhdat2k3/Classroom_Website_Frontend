import { useQuery } from "@tanstack/react-query"
import { getUsersApi } from "../api/getUsers"

export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUsersApi,
  })
}
