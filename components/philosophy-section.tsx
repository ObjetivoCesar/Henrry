"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, XCircle } from "lucide-react"

const myths = [
  {
    myth: "El ayuno intermitente hace magia",
    reality:
      "La mayoría de beneficios ocurren porque terminas comiendo menos, no por el ayuno en sí. Lo que marca la diferencia es comer alineado a tus calorías y macros.",
  },
  {
    myth: "Biseries y triseries en todo = entrenar más duro",
    reality:
      "En realidad solo estás acumulando fatiga y reduciendo tu capacidad de progresar. Un plan simple con progresión real es más efectivo.",
  },
  {
    myth: "No siento el músculo, algo estoy haciendo mal",
    reality:
      "Lo importante es la técnica, acercarte al fallo y progresar semana a semana. No siempre vas a sentir el músculo y eso está bien.",
  },
]

export function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-neutral-950">
      <div className="container mx-auto px-4">
        <div
          className={`max-w-3xl mx-auto text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-primary font-semibold uppercase tracking-wide mb-2">Mi filosofía</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">Ciencia + Experiencia + Sentido Común</h2>
          <p className="text-neutral-400 text-lg">
            Desmontando mitos del fitness para que entrenes de forma inteligente
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {myths.map((item, index) => (
            <Card
              key={index}
              className={`bg-neutral-900 border-neutral-800 hover:border-primary/50 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="font-medium text-white">{item.myth}</p>
                </div>
                <div className="h-px bg-neutral-800" />
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-neutral-400">{item.reality}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
