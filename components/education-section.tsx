import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award } from "lucide-react"
import { education } from "@/lib/mock-data"

export function EducationSection() {
  return (
    <section id="formacion" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Formación</Badge>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Formación Académica
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Años de preparación y actualización constante para brindarte la mejor atención
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border hidden md:block" />

          <div className="space-y-8">
            {education.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                  <div
                    className={`bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow ${
                      index % 2 === 0 ? "" : "md:ml-auto"
                    } max-w-md`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        {index === 0 ? (
                          <GraduationCap className="w-5 h-5 text-primary" />
                        ) : (
                          <Award className="w-5 h-5 text-primary" />
                        )}
                      </div>
                      <span className="text-sm font-medium text-primary">{item.year}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.degree}</h3>
                    <p className="text-muted-foreground">{item.institution}</p>
                  </div>
                </div>

                <div className="hidden md:flex w-4 h-4 rounded-full bg-primary border-4 border-background shadow-md z-10" />

                <div className="flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
