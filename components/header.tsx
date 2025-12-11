"use client"

import { useState, useEffect } from "react"
import { Calendar, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CONTACT } from "@/lib/constants"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#sobre-mi", label: "Sobre mí" },
    { href: "#servicios", label: "Servicios" },
    { href: "#testimonios", label: "Testimonios" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/95 backdrop-blur-md shadow-lg border-b border-white/10" : "bg-transparent"
      }`}
      role="banner"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" aria-label="Ir al inicio">
            <span className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors tracking-tight">
              HENRY CASTILLO
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="flex items-center gap-3">
            <Button
              asChild
              size="sm"
              className="gap-2 bg-primary hover:bg-primary/90 text-white font-semibold hidden sm:flex"
            >
              <a
                href={CONTACT.calLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Agenda una llamada gratuita (abre en nueva ventana)"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Agenda una Llamada</span>
              </a>
            </Button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-white/10" aria-label="Navegación móvil">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/80 hover:text-primary transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button asChild className="w-full gap-2 bg-primary hover:bg-primary/90 text-white font-semibold mt-2">
                <a
                  href={CONTACT.calLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Agenda una llamada gratuita (abre en nueva ventana)"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Agenda una Llamada
                </a>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
