import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"
import { doctorInfo } from "@/lib/mock-data"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">MV</span>
              </div>
              <div>
                <p className="font-semibold text-lg">{doctorInfo.name}</p>
                <p className="text-sm text-background/70">{doctorInfo.specialty}</p>
              </div>
            </div>
            <p className="text-background/70 max-w-sm">{doctorInfo.tagline}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Enlaces Rápidos</h3>
            <nav className="flex flex-col gap-2">
              <Link href="#servicios" className="text-background/70 hover:text-primary transition-colors">
                Servicios
              </Link>
              <Link href="#formacion" className="text-background/70 hover:text-primary transition-colors">
                Formación
              </Link>
              <Link href="#ubicaciones" className="text-background/70 hover:text-primary transition-colors">
                Ubicaciones
              </Link>
              <Link href="/blog" className="text-background/70 hover:text-primary transition-colors">
                Blog
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <div className="flex flex-col gap-3">
              <a
                href={`tel:${doctorInfo.phone}`}
                className="flex items-center gap-2 text-background/70 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{doctorInfo.phone}</span>
              </a>
              <a
                href={`mailto:${doctorInfo.email}`}
                className="flex items-center gap-2 text-background/70 hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm">{doctorInfo.email}</span>
              </a>
              <div className="flex items-start gap-2 text-background/70">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span className="text-sm">Sonora, México</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} {doctorInfo.name}. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/admin" className="text-background/50 hover:text-primary transition-colors">
              Administración
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
