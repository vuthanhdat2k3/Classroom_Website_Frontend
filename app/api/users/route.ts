import { NextResponse } from "next/server"
import fs from "fs/promises"
import path from "path"

const dbPath = path.join(process.cwd(), "mock-users.json")

interface User {
  username: string
  email: string
  password: string
  token: string
}

async function ensureDB() {
  try {
    await fs.access(dbPath)
  } catch {
    await fs.writeFile(dbPath, JSON.stringify([]))
  }
}

export async function GET() {
  await ensureDB()
  const data = await fs.readFile(dbPath, "utf-8")
  const users: User[] = JSON.parse(data)

  // Không trả password, token
  const safeUsers = users.map(({ username, email }) => ({ username, email }))

  return NextResponse.json({ success: true, users: safeUsers }, { status: 200 })
}
