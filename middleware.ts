// middleware.ts
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value
  const { pathname } = req.nextUrl

  // Các route cần đăng nhập
  const protectedRoutes = ["/admin", "/dashboard", "/profile"]

  // Các route chỉ dành cho user chưa đăng nhập (app uses /auth/login and /auth/register)
  const authRoutes = ["/auth/login", "/auth/register"]

  // Nếu chưa login mà vào protected → redirect về login
  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    if (!token) {
      const loginUrl = new URL("/login", req.url)
      return NextResponse.redirect(loginUrl)
    }
  }

  // Nếu đã login mà vẫn vào login/register → redirect về home
  if (authRoutes.some((route) => pathname.startsWith(route))) {
    if (token) {
      const homeUrl = new URL("/", req.url)
      return NextResponse.redirect(homeUrl)
    }
  }

  return NextResponse.next()
}

// Cấu hình matcher: áp dụng cho tất cả trừ static files / api
export const config = {
  matcher: ["/((?!api|_next|static|.*\\..*).*)"],
}
