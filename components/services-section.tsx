"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { EvaluationModal } from "@/components/evaluation-modal"
import { Check, Zap, Users, Video } from "lucide-react"
import { CONTACT } from "@/lib/constants"

const services = [
  {
    title: "Asesoría Online",
    description: "Entrenamiento personalizado desde cualquier lugar",
    icon: Video,
    features: [
      "Rutina 100% personalizada",
      "Ajustes semanales/quincenales",
      "Seguimiento por WhatsApp",
      "Videos explicativos de ejercicios",
      "Guía de nutrición básica",
    ],
    highlighted: true,
    cta: "evaluation",
  },
  {
    title: "Entrenamiento Presencial",
    description: "Sesiones uno a uno en Loja, Ecuador",
    icon: Users,
    features: [
      "Corrección de técnica en tiempo real",
      "Motivación y acompañamiento",
      "Mediciones de progreso",
      "Flexibilidad de horarios",
      "Resultados más rápidos",
    ],
    highlighted: false,
    cta: "call",
  },
  {
    title: "Llamada de Valoración",
    description: "45 minutos gratuitos para conocer tu situación",
    icon: Zap,
    features: [
      "Análisis de tu situación actual",
      "Definición de objetivos",
      "Recomendaciones personalizadas",
      "Sin compromiso",
      "100% gratuita",
    ],
    highlighted: false,
    cta: "call",
  },
]

export function ServicesSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleCTA = (type: string) => {
    if (type === "evaluation") {
      setIsModalOpen(true)
    } else {
      window.open(CONTACT.calLink, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <>
      <section id="servicios" className="py-20 bg-white" aria-labelledby="services-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-primary font-semibold uppercase tracking-wide mb-2">Servicios</p>
            <h2 id="services-heading" className="text-3xl sm:text-4xl font-bold mb-4 text-neutral-900">
              Elige el plan que mejor se adapte a ti
            </h2>
            <p className="text-neutral-600 text-lg">Opciones flexibles para todos los niveles y objetivos</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className={`relative transition-all duration-300 hover:shadow-xl ${
                  service.highlighted
                    ? "border-primary shadow-lg bg-neutral-900 text-white md:-translate-y-2"
                    : "border-neutral-200 bg-white hover:-translate-y-1"
                }`}
              >
                {service.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Más popular
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <div
                    className={`mx-auto w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                      service.highlighted ? "bg-primary/20" : "bg-primary/10"
                    }`}
                  >
                    <service.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <CardTitle className={service.highlighted ? "text-white" : "text-neutral-900"}>
                    {service.title}
                  </CardTitle>
                  <CardDescription className={service.highlighted ? "text-neutral-300" : "text-neutral-600"}>
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3" aria-label={`Características de ${service.title}`}>
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary flex-shrink-0" aria-hidden="true" />
                        <span className={service.highlighted ? "text-neutral-300" : "text-neutral-600"}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full font-semibold ${
                      service.highlighted ? "bg-primary hover:bg-primary/90 text-white" : ""
                    }`}
                    variant={service.highlighted ? "default" : "outline"}
                    onClick={() => handleCTA(service.cta)}
                  >
                    {service.cta === "call" ? "Agendar llamada" : "Empezar ahora"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <EvaluationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
