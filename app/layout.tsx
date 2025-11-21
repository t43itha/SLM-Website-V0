import type React from "react"
import type { Metadata } from "next"
import { Tenor_Sans, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import NavigationWrapper from "@/components/navigation-wrapper"
import Footer from "@/components/footer"

const tenor = Tenor_Sans({ weight: "400", subsets: ["latin"], variable: "--font-tenor" })
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" })

export const metadata: Metadata = {
  title: "Royalhouse Chapel NCC - Welcome Home",
  description:
    "Touching Our Generation With The Power Of God. Join us for worship, fellowship, and spiritual growth in South London.",
  keywords: "church, worship, South London, Dulwich, Pentecostal, Royalhouse Chapel, NCC",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${tenor.variable} ${jakarta.variable} font-sans antialiased bg-[#FAFAF9] text-[#1A1A1A] selection:bg-[#E76F51] selection:text-white`}>
        <NavigationWrapper />
        <div className="pt-0">{children}</div>
        <Footer />
      </body>
    </html>
  )
}
