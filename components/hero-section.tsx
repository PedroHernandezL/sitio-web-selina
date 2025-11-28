import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Video, Calendar, CheckCircle2 } from "lucide-react"
import { doctorInfo } from "@/lib/mock-data"

export function HeroSection() {
  const whatsappLink = `https://wa.me/${doctorInfo.whatsapp.replace(/\+/g, "")}?text=Hola,%20me%20gustaría%20agendar%20una%20cita`

  return (
    <section className="relative pt-20 md:pt-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
              <Video className="w-3 h-3 mr-1" />
              Consultas Online Disponibles
            </Badge>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {doctorInfo.name}
            </h1>

            <p className="text-xl md:text-2xl text-primary font-medium mb-4">{doctorInfo.specialty}</p>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">{doctorInfo.description}</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <Video className="w-5 h-5" />
                  Agendar Consulta Online
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Cita Presencial
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>+15 años de experiencia</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Atención personalizada</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Certificada</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-3xl" />
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-background shadow-2xl">
                <Image src="/professional-female-doctor-portrait-purple-scrubs-.jpg" alt={doctorInfo.name} fill className="object-cover" priority />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm font-medium">Disponible Online</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
