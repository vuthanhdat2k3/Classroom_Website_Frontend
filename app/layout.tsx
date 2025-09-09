import "./globals.css"
import { Sidebar } from "@/components/slidebar"
import { Providers } from "./providers"
import Navbar from "@/components/navbar"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen">
        
        <Sidebar />
        <main className="flex-1 p-6">
          <Navbar />
          <Providers>{children}</Providers>
        </main>
      </body>
    </html>
  )
}
