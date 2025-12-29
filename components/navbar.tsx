"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Menu, X, Home, Images, BookOpen, Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"

const navItems = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/galeri", label: "Galeri", icon: Images },
  { href: "/blog", label: "Blog", icon: BookOpen },
  { href: "/kontak", label: "Kontak", icon: Mail },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, systemTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const currentTheme = mounted ? (theme === "system" ? systemTheme : theme) : "light"
  const logoSrc = currentTheme === "dark" ? "/main/white.webp" : "/main/dark.webp"

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src={logoSrc}
            alt="TERRAVERA"
            width={44}
            height={44}
            priority
            className="rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
          />
          <div className="hidden md:flex flex-col">
            <span className="font-heading font-bold text-lg text-foreground leading-tight">TERRAVERA</span>
            <span className="font-heading font-semibold text-xs text-muted-foreground">Sains dan Teknologi</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                <Icon size={18} />
                {item.label}
              </Link>
            )
          })}
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button className="p-2 text-foreground rounded-full hover:bg-slate-100 transition-colors" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-80" : "max-h-0",
        )}
      >
        <div className="container mx-auto px-4 py-4 flex flex-col gap-4 border-t border-border">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            )
          })}
        </div>
      </div>
    </header>
  )
}
