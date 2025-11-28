"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Mail, CheckCircle2 } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulación de suscripción - aquí conectarías tu API
    setIsSubscribed(true)
    setEmail("")
  }

  return (
    <section className="py-20 bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Badge className="mb-4 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
          Newsletter
        </Badge>
        <h2
          className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Suscríbete a mi Newsletter
        </h2>
        <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
          Recibe consejos de salud, información sobre nuevos artículos y actualizaciones directamente en tu correo
        </p>

        {isSubscribed ? (
          <div className="flex items-center justify-center gap-3 bg-primary-foreground/10 rounded-lg p-6 max-w-md mx-auto">
            <CheckCircle2 className="w-6 h-6 text-green-300" />
            <p className="text-primary-foreground font-medium">¡Gracias por suscribirte! Pronto recibirás noticias.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="Tu correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="pl-10 bg-primary-foreground text-foreground border-0 h-12"
              />
            </div>
            <Button type="submit" size="lg" className="bg-foreground text-background hover:bg-foreground/90 h-12">
              Suscribirme
            </Button>
          </form>
        )}

        <p className="text-xs text-primary-foreground/60 mt-4">
          Al suscribirte, aceptas recibir correos electrónicos. Puedes cancelar en cualquier momento.
        </p>
      </div>
    </section>
  )
}
