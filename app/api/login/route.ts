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

async function ensureDB() {
  try {
    await fs.access(dbPath);
  } catch {
    await fs.writeFile(dbPath, JSON.stringify([]));
  }
}

export async function POST(req: Request) {
  await ensureDB();
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json(
      { success: false, message: "Missing email or password" },
      { status: 400 }
    );
  }

  const data = await fs.readFile(dbPath, "utf-8");
  const users: User[] = JSON.parse(data);

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return NextResponse.json(
      { success: false, message: "Invalid credentials" },
      { status: 401 }
    );
  }

  const res = NextResponse.json(
    {
      success: true,
      user: { username: user.username, email: user.email },
      token: user.token,
    },
    { status: 200 }
  );

  // set HttpOnly cookie with the name 'token' so middleware can read it
  res.cookies.set("token", user.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24, // 1 day
  });

  return res;
}
