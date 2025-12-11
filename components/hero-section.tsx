"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { EvaluationModal } from "@/components/evaluation-modal"
import { Calendar, ClipboardCheck, ChevronDown } from "lucide-react"
import Image from "next/image"
import { CONTACT } from "@/lib/constants"

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToServices = () => {
    document.getElementById("servicios")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <section
        className="relative min-h-screen flex items-center overflow-hidden pt-16 md:pt-20"
        aria-labelledby="hero-heading"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/503891860-4098892280381711-848031671112462455-n.jpg"
            alt=""
            fill
            className="object-cover object-top"
            priority
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="max-w-3xl space-y-8 md:space-y-10">
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-2 bg-primary/20 border border-primary/40 backdrop-blur-sm rounded-full px-4 py-2 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm font-medium text-white">Entrenamiento Online y Presencial</span>
            </div>

            <h1
              id="hero-heading"
              className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance text-white transition-all duration-700 delay-100 drop-shadow-lg ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              Transforma tu cuerpo con{" "}
              <span className="text-primary drop-shadow-md">ciencia, experiencia y sentido común</span>
            </h1>

            <p
              className={`text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed max-w-2xl transition-all duration-700 delay-200 drop-shadow-md ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              Sin dietas extremas. Sin rutinas imposibles. Un plan 100% personalizado que se adapta a tu vida, no al
              revés. Resultados reales que puedes mantener.
            </p>

            {/* CTAs */}
            <div
              className={`flex flex-col sm:flex-row gap-4 pt-6 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              <Button
                size="lg"
                className="text-lg px-8 py-7 gap-2 bg-primary hover:bg-primary/90 text-white font-semibold w-full sm:w-auto shadow-lg shadow-primary/25"
                asChild
              >
                <a
                  href={CONTACT.calLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Agenda una llamada gratuita de valoración (abre en nueva ventana)"
                >
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                  Agenda tu Llamada Gratis
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-7 gap-2 border-white/30 hover:bg-white/10 bg-white/5 backdrop-blur-sm text-white font-semibold w-full sm:w-auto"
                onClick={() => setIsModalOpen(true)}
                aria-haspopup="dialog"
              >
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                Evaluación Gratuita
              </Button>
            </div>

            <div
              className={`flex flex-wrap items-center gap-6 sm:gap-8 pt-8 text-sm md:text-base text-white/80 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-primary font-bold text-2xl sm:text-3xl drop-shadow-md">45 min</span>
                <span className="drop-shadow-sm">de valoración sin costo</span>
              </div>
              <div className="hidden sm:block h-8 w-px bg-white/30" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <span className="text-primary font-bold text-2xl sm:text-3xl drop-shadow-md">100%</span>
                <span className="drop-shadow-sm">personalizado</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToServices}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce text-white/60 hover:text-primary transition-colors cursor-pointer p-2"
          aria-label="Desplazarse hacia abajo"
        >
          <ChevronDown className="h-10 w-10" aria-hidden="true" />
        </button>
      </section>

      <EvaluationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
