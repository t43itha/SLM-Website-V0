"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Heart } from "lucide-react"

interface NavigationProps {
  showStamp?: boolean
}

export default function Navigation({ showStamp = false }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/connect", label: "Connect" },
    { href: "/give", label: "Give" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <div className="bg-white/90 backdrop-blur-xl border border-white/20 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] px-6 py-3 flex items-center justify-between w-full max-w-5xl transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 group mr-8">
          <div className="bg-[#E76F51] p-2 rounded-full shadow-sm group-hover:scale-105 transition-transform">
            <Heart className="h-4 w-4 text-white fill-white" />
          </div>
          <div className="font-display font-medium text-lg text-[#1A1A1A] tracking-tight">Royalhouse</div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[#6B7280] hover:text-[#1A1A1A] hover:bg-[#F5F5F4] px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center space-x-2 ml-8">
          <Button
            variant="ghost"
            className="text-[#6B7280] hover:text-[#1A1A1A] hover:bg-[#F5F5F4] text-sm font-medium rounded-full px-5"
          >
            Log In
          </Button>
          <Button className="bg-[#1A1A1A] text-white hover:bg-[#292524] font-medium px-6 rounded-full text-sm transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5" asChild>
            <Link href="/give">Give</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button variant="ghost" size="icon" className="md:hidden text-[#1A1A1A]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 mt-2 mx-4 p-4 bg-white rounded-2xl shadow-xl border border-gray-100">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#1A1A1A] hover:bg-[#F5F5F4] px-4 py-3 rounded-xl font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col space-y-2 pt-2 border-t border-gray-100 mt-2">
              <Button
                variant="ghost"
                className="w-full justify-start px-4 py-3 text-[#6B7280] hover:text-[#1A1A1A] hover:bg-[#F5F5F4]"
              >
                Log In
              </Button>
              <Button className="w-full bg-[#1A1A1A] text-white hover:bg-[#292524] rounded-xl py-6" asChild>
                <Link href="/give">Give</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
