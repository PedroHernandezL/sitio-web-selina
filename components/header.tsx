"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Video } from "lucide-react"
import { doctorInfo } from "@/lib/mock-data"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const whatsappLink = `https://wa.me/${doctorInfo.whatsapp.replace(/\+/g, "")}?text=Hola,%20me%20gustaría%20agendar%20una%20cita`

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">MG</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-semibold text-foreground">{doctorInfo.name}</p>
              <p className="text-xs text-muted-foreground">{doctorInfo.specialty}</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#servicios"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Servicios
            </Link>
            <Link
              href="#formacion"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Formación
            </Link>
            <Link
              href="#ubicaciones"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Ubicaciones
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Blog
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <a href={`tel:${doctorInfo.phone}`} className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Llamar
              </a>
            </Button>
            <Button size="sm" asChild className="bg-primary hover:bg-primary/90">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Video className="w-4 h-4" />
                Consulta Online
              </a>
            </Button>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <nav className="flex flex-col px-4 py-4 gap-4">
            <Link
              href="#servicios"
              className="text-sm font-medium text-muted-foreground hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Servicios
            </Link>
            <Link
              href="#formacion"
              className="text-sm font-medium text-muted-foreground hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Formación
            </Link>
            <Link
              href="#ubicaciones"
              className="text-sm font-medium text-muted-foreground hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Ubicaciones
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium text-muted-foreground hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>
            <div className="flex flex-col gap-2 pt-2 border-t border-border">
              <Button variant="outline" size="sm" asChild>
                <a href={`tel:${doctorInfo.phone}`} className="flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  Llamar
                </a>
              </Button>
              <Button size="sm" asChild>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <Video className="w-4 h-4" />
                  Consulta Online
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
