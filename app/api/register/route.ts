import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const dbPath = path.join(process.cwd(), "mock-users.json");

interface User {
  username: string;
  email: string;
  password: string;
  token: string;
}

// Đảm bảo file tồn tại
async function ensureDB() {
  try {
    await fs.access(dbPath);
  } catch {
    await fs.writeFile(dbPath, JSON.stringify([]));
  }
}

export async function POST(req: Request) {
  await ensureDB();
  const { username, email, password } = await req.json();

  if (!username || !email || !password) {
    return NextResponse.json({ success: false, message: "Missing fields" }, { status: 400 });
  }

  const data = await fs.readFile(dbPath, "utf-8");
  const users: User[] = JSON.parse(data);

  // Kiểm tra email đã tồn tại
  if (users.find((u) => u.email === email)) {
    return NextResponse.json({ success: false, message: "Email already exists" }, { status: 400 });
  }

  const newUser: User = {
    username,
    email,
    password, // 🔒 Trong thực tế nên hash password
    token: `fake-jwt-${Date.now()}`,
  };

  users.push(newUser);
  await fs.writeFile(dbPath, JSON.stringify(users, null, 2));

  return NextResponse.json(
    {
      success: true,
      user: { username: newUser.username, email: newUser.email },
      token: newUser.token,
    },
    { status: 201 }
  );
}
