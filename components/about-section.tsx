"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Dumbbell, Brain, Heart } from "lucide-react"

export function AboutSection() {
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
    <section ref={sectionRef} id="sobre-mi" className="py-20 bg-black" aria-labelledby="about-heading">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative aspect-square max-w-md mx-auto">
              <Image
                src="/images/513249579-4119168998354039-2382360676927873571-n.jpg"
                alt="Henry Castillo en el gimnasio demostrando su físico atlético"
                fill
                className="object-cover rounded-2xl"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -right-4 bg-primary text-white p-4 rounded-xl shadow-lg">
                <p className="text-3xl font-bold">+5</p>
                <p className="text-sm">Años de experiencia</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="space-y-2">
              <p className="text-primary font-semibold uppercase tracking-wide">Sobre mí</p>
              <h2 id="about-heading" className="text-3xl sm:text-4xl font-bold text-white">
                Henry Castillo
              </h2>
              <p className="text-xl text-neutral-400">Entrenador Personal & Online</p>
            </div>

            <p className="text-neutral-400 leading-relaxed">
              Soy entrenador personal certificado de Loja, Ecuador. Mi enfoque combina ciencia, experiencia y sentido
              común para crear programas de entrenamiento que realmente funcionan y que puedes mantener a largo plazo.
            </p>

            <div className="grid gap-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Brain className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Enfoque Científico</h3>
                  <p className="text-sm text-neutral-400">Programas basados en evidencia, no en modas pasajeras</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Dumbbell className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Entrenamiento Efectivo</h3>
                  <p className="text-sm text-neutral-400">Técnica correcta, progresión real y resultados medibles</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Heart className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Seguimiento Personalizado</h3>
                  <p className="text-sm text-neutral-400">Acompañamiento constante para asegurar tu progreso</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
