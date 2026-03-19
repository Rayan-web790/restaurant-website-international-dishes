"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Menu" },
    { href: "/about", label: "About" },
    { href: "/feedbacks", label: "Testimonials" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <header
      className={`header-3d sticky top-0 z-50 w-full border-b transition-all duration-300 ${scrolled
        ? 'bg-white/95 shadow-lg backdrop-blur-md'
        : 'bg-white/95 backdrop-blur-md'
        }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative h-12 w-12 group-hover:scale-110 transition-transform duration-300">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/image-1764269929235.png"
              alt="Tacos aTable Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="text-xl font-semibold text-foreground">Tacos aTable</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-all hover:text-orange-600 hover:scale-105 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-600 transition-all group-hover:w-full"></span>
            </Link>
          ))}
          <Button asChild size="sm" className="ml-4 hover-3d bg-orange-600 hover:bg-orange-700">
            <Link href="/contact">
              <Phone className="mr-2 h-4 w-4" />
              Book Now
            </Link>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden hover:scale-110 transition-transform"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="border-t bg-white md:hidden animate-fade-in">
          <div className="container mx-auto space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-foreground/80 hover:bg-orange-50 hover:text-orange-600 transition-all hover:translate-x-1"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="w-full hover-3d bg-orange-600 hover:bg-orange-700">
              <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                <Phone className="mr-2 h-4 w-4" />
                Book Now
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}