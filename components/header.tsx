"use client"

import { useState } from "react"
import { Menu, X, Shield } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Team", href: "/team" },
    { label: "About", href: "/about" },
    { label: "Dashboard", href: "/dashboard" },
  ]

  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-cyan-500/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
            <Shield size={18} className="text-black font-bold" />
          </div>
          <span className="font-bold text-lg text-foreground">TDL</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition ${
                isActive(item.href) ? "text-cyan-400 font-semibold" : "text-muted-foreground hover:text-cyan-400"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="px-6 py-2 bg-cyan-500 text-black rounded-full font-semibold hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/50 transition"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-card border-b border-cyan-500/20 md:hidden">
            <div className="flex flex-col gap-4 p-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`transition ${
                    isActive(item.href) ? "text-cyan-400 font-semibold" : "text-muted-foreground hover:text-cyan-400"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="px-6 py-2 bg-cyan-500 text-black rounded-full font-semibold w-full hover:bg-cyan-400 transition text-center"
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
