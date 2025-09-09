"use client"

import { useUsers } from "../hooks/useUsers"

export function UserList() {
  const { data, isLoading, isError, error } = useUsers()

  if (isLoading) return <p>Loading users...</p>
  if (isError) return <p className="text-red-500">❌ {(error as Error).message}</p>

  return (
    <div className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow">
      <h2 className="text-xl font-bold mb-4">User List</h2>
      <table className="w-full border border-gray-300 dark:border-gray-700">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-700">
            <th className="p-2 border">Username</th>
            <th className="p-2 border">Email</th>
          </tr>
        </thead>
        <tbody>
          {data?.users.map((u: any, i: number) => (
            <tr key={i} className="border-t">
              <td className="p-2 border">{u.username}</td>
              <td className="p-2 border">{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
