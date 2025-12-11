"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { EvaluationModal } from "@/components/evaluation-modal"
import { Calendar, ClipboardCheck, ArrowRight } from "lucide-react"
import { CONTACT } from "@/lib/constants"

export function CTASection() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <section className="py-20 bg-primary text-white relative overflow-hidden" aria-labelledby="cta-heading">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div
            className="absolute top-0 left-0 w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 id="cta-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">
              ¿Listo para transformar tu cuerpo de forma inteligente?
            </h2>
            <p className="text-lg sm:text-xl opacity-90 max-w-2xl mx-auto">
              Agenda una llamada gratuita de 45 minutos o completa la evaluación para que pueda diseñarte un plan
              totalmente personalizado.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 py-6 gap-2 bg-white text-primary hover:bg-white/90 font-semibold"
                asChild
              >
                <a
                  href={CONTACT.calLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Agenda tu llamada gratuita (abre en nueva ventana)"
                >
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                  Agenda tu Llamada
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 gap-2 border-white/30 text-white hover:bg-white/10 bg-transparent font-semibold"
                onClick={() => setIsModalOpen(true)}
                aria-haspopup="dialog"
              >
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                Completa la Evaluación
              </Button>
            </div>

            <p className="text-sm opacity-70">Sin compromiso. Sin presión. Solo información valiosa para ti.</p>
          </div>
        </div>
      </section>

      <EvaluationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
