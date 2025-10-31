import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { SidebarNav } from "@/components/sidebar-nav"
import { MobileNav } from "@/components/mobile-nav"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Poru! AI — From Vision to Venture",
  description: "Your AI co-founder that turns ideas into companies",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} font-sans antialiased bg-background text-foreground`}>
        <div className="flex min-h-screen">
          <SidebarNav />
          <main className="flex-1 relative">
            <MobileNav />
            {children}
          </main>
        </div>
        <Analytics />
      </body>
    </html>
  )
}

