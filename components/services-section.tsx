import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Stethoscope, Video, Heart, ClipboardList, FileText, Apple } from "lucide-react"
import { services } from "@/lib/mock-data"

const iconMap: Record<string, React.ReactNode> = {
  stethoscope: <Stethoscope className="w-6 h-6" />,
  video: <Video className="w-6 h-6" />,
  heart: <Heart className="w-6 h-6" />,
  clipboard: <ClipboardList className="w-6 h-6" />,
  file: <FileText className="w-6 h-6" />,
  apple: <Apple className="w-6 h-6" />,
}

export function ServicesSection() {
  return (
    <section id="servicios" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Servicios</Badge>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Servicios Médicos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ofrezco una amplia gama de servicios médicos para cuidar de tu salud de manera integral
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                service.featured ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "bg-card"
              }`}
            >
              {service.featured && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary text-primary-foreground">Destacado</Badge>
                </div>
              )}
              <CardHeader>
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                    service.featured ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"
                  }`}
                >
                  {iconMap[service.icon]}
                </div>
                <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
