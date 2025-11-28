import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })
const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Dra. María Valencia | Medicina General y Consultas Online",
  description:
    "Doctora especialista en medicina general con más de 15 años de experiencia. Consultas presenciales y online. Agenda tu cita hoy.",
  keywords: "doctora, medicina general, consultas online, salud, citas médicas",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} ${playfair.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
