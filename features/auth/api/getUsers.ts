export async function getUsersApi() {
  const res = await fetch("/api/users")
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.message || "Failed to fetch users")
  }
  return res.json()
}
