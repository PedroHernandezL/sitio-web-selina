"use client"

import { MessageCircle } from "lucide-react"
import { doctorInfo } from "@/lib/mock-data"

export function WhatsAppButton() {
  const whatsappLink = `https://wa.me/${doctorInfo.whatsapp.replace(/\+/g, "")}?text=Hola,%20me%20gustaría%20agendar%20una%20cita`

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white" />
    </a>
  )
}
