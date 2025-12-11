"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft, ChevronRight, ClipboardList, Send, CheckCircle } from "lucide-react"
import { CONTACT } from "@/lib/constants"

const totalSections = 8

interface EvaluationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function EvaluationModal({ isOpen, onClose }: EvaluationModalProps) {
  const [currentSection, setCurrentSection] = useState(0)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    edad: "",
    estatura: "",
    peso: "",
    ocupacion: "",
    actividadDiaria: "",
    deportePrevio: "",
    tiempoPractica: "",
    entrenamientoActual: "",
    rutinaActual: "",
    diasEntrenamiento: "",
    ejerciciosEvitar: "",
    lugarEntrenamiento: "",
    dolorIncomodidad: "",
    lesionesPrevia: "",
    enfermedades: "",
    medicamentos: "",
    calidadSueno: "",
    diasDisponibles: "",
    tiempoPorSesion: "",
    horarioPreferido: "",
    objetivoPrincipal: "",
    movimientoInseguridad: "",
    seguimiento: "",
    comentariosAdicionales: "",
  })

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextSection = () => {
    if (currentSection < totalSections - 1) {
      setCurrentSection((prev) => prev + 1)
    }
  }

  const prevSection = () => {
    if (currentSection > 0) {
      setCurrentSection((prev) => prev - 1)
    }
  }

  const formatMessage = () => {
    // Formato de texto plano para mejor legibilidad
    const lines = [
      "NUEVA EVALUACION DE ENTRENAMIENTO",
      "=" + "=".repeat(50),
      "",
      "1. DATOS GENERALES",
      "-".repeat(50),
      `Nombre: ${formData.nombreCompleto}`,
      `Edad: ${formData.edad} años`,
      `Estatura: ${formData.estatura} cm`,
      `Peso: ${formData.peso} kg`,
      `Ocupación: ${formData.ocupacion}`,
      `Actividad Diaria: ${formData.actividadDiaria}`,
      "",
      "2. HISTORIAL DEPORTIVO",
      "-".repeat(50),
      `Deporte Previo: ${formData.deportePrevio}`,
      `Tiempo de Práctica: ${formData.tiempoPractica}`,
      "",
      "3. ENTRENAMIENTO ACTUAL",
      "-".repeat(50),
      `Entrena Actualmente: ${formData.entrenamientoActual === "si" ? "Sí" : "No"}`,
    ]

    if (formData.entrenamientoActual === "si") {
      lines.push(
        `Rutina Actual: ${formData.rutinaActual}`,
        `Días por Semana: ${formData.diasEntrenamiento}`
      )
    }

    lines.push(
      `Ejercicios a Evitar: ${formData.ejerciciosEvitar}`,
      `Lugar de Entrenamiento: ${formData.lugarEntrenamiento}`,
      `Dolor o Incomodidad: ${formData.dolorIncomodidad}`,
      "",
      "4. HISTORIAL DE LESIONES",
      "-".repeat(50),
      `Detalle: ${formData.lesionesPrevia}`,
      "",
      "5. SALUD",
      "-".repeat(50),
      `Enfermedades: ${formData.enfermedades}`,
      `Medicamentos: ${formData.medicamentos}`,
      `Calidad de Sueño (1-5): ${formData.calidadSueno}`,
      "",
      "6. DISPONIBILIDAD",
      "-".repeat(50),
      `Días Disponibles: ${formData.diasDisponibles}`,
      `Tiempo por Sesión: ${formData.tiempoPorSesion}`,
      `Horario Preferido: ${formData.horarioPreferido}`,
      "",
      "7. OBJETIVOS",
      "-".repeat(50),
      `Objetivo Principal: ${formData.objetivoPrincipal}`,
      `Miedos o Inseguridades: ${formData.movimientoInseguridad}`,
      `Seguimiento: ${formData.seguimiento}`,
      `Comentarios Adicionales: ${formData.comentariosAdicionales}`,
      "",
      "=" + "=".repeat(50),
      "Gracias por completar la evaluación"
    )

    return lines.join("\n")
  }

  const handleSubmit = () => {
    const message = formatMessage()

    // Enviar el mensaje completo directamente a WhatsApp
    const whatsappUrl = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")

    // Mostrar estado de éxito
    setIsSubmitted(true)
  }

  const handleClose = () => {
    setCurrentSection(0)
    setFormData({
      nombreCompleto: "",
      edad: "",
      estatura: "",
      peso: "",
      ocupacion: "",
      actividadDiaria: "",
      deportePrevio: "",
      tiempoPractica: "",
      entrenamientoActual: "",
      rutinaActual: "",
      diasEntrenamiento: "",
      ejerciciosEvitar: "",
      lugarEntrenamiento: "",
      dolorIncomodidad: "",
      lesionesPrevia: "",
      enfermedades: "",
      medicamentos: "",
      calidadSueno: "",
      diasDisponibles: "",
      tiempoPorSesion: "",
      horarioPreferido: "",
      objetivoPrincipal: "",
      movimientoInseguridad: "",
      seguimiento: "",
      comentariosAdicionales: "",
    })
    setIsSubmitted(false)
    onClose()
  }

  const progress = ((currentSection + 1) / totalSections) * 100

  if (isSubmitted) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center py-8 space-y-6">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-gray-900">¡Evaluación Enviada!</h3>
              <p className="text-lg text-gray-600">
                Tu evaluación se ha enviado a WhatsApp correctamente.
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg text-left text-sm space-y-2 border border-gray-100">
              <p className="font-semibold text-gray-700">Siguientes pasos:</p>
              <ol className="list-decimal list-inside space-y-1 text-gray-600">
                <li>Se abrirá WhatsApp automáticamente.</li>
                <li>Verás tu evaluación completa en el campo de mensaje.</li>
                <li>Revisa la información y haz clic en enviar.</li>
              </ol>
            </div>

            <Button onClick={handleClose} className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-6 text-lg">
              Entendido, cerrar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  const sections = [
    // Sección 0: Introducción
    <div key="intro" className="space-y-6 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <ClipboardList className="h-8 w-8 text-primary" />
      </div>
      <div className="space-y-3">
        <h2 className="text-xl font-bold">Evaluación para tu Rutina</h2>
        <p className="text-sm text-muted-foreground">
          Este formulario me ayudará a conocer tu historial, objetivos y condiciones actuales para diseñarte una rutina
          totalmente personalizada. Te tomará menos de 5 minutos.
        </p>
      </div>
    </div>,

    // Sección 1: Datos Generales
    <div key="datos" className="space-y-4">
      <div className="space-y-1">
        <h3 className="font-semibold">SECCIÓN 1: Datos Generales</h3>
        <p className="text-xs text-muted-foreground">Información básica sobre ti</p>
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="nombre" className="text-sm">
            1. Nombre completo *
          </Label>
          <Input
            id="nombre"
            value={formData.nombreCompleto}
            onChange={(e) => updateFormData("nombreCompleto", e.target.value)}
            placeholder="Tu nombre completo"
            className="h-9"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="edad" className="text-sm">
              2. Edad *
            </Label>
            <Input
              id="edad"
              type="number"
              value={formData.edad}
              onChange={(e) => updateFormData("edad", e.target.value)}
              placeholder="Ej: 25"
              className="h-9"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="estatura" className="text-sm">
              3. Estatura (cm) *
            </Label>
            <Input
              id="estatura"
              type="number"
              value={formData.estatura}
              onChange={(e) => updateFormData("estatura", e.target.value)}
              placeholder="Ej: 175"
              className="h-9"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="peso" className="text-sm">
              4. Peso actual (kg) *
            </Label>
            <Input
              id="peso"
              type="number"
              value={formData.peso}
              onChange={(e) => updateFormData("peso", e.target.value)}
              placeholder="Ej: 70"
              className="h-9"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ocupacion" className="text-sm">
              5. Ocupación *
            </Label>
            <Input
              id="ocupacion"
              value={formData.ocupacion}
              onChange={(e) => updateFormData("ocupacion", e.target.value)}
              placeholder="Tu ocupación"
              className="h-9"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-sm">6. ¿Cómo describes tu actividad diaria? *</Label>
          <RadioGroup
            value={formData.actividadDiaria}
            onValueChange={(value) => updateFormData("actividadDiaria", value)}
            className="space-y-1.5"
          >
            {[
              { value: "sedentaria", label: "Sedentaria (paso mucho tiempo sentado)" },
              { value: "moderada", label: "Moderada (camino y me muevo durante el día)" },
              { value: "activa", label: "Activa (trabajo físicamente o me muevo bastante)" },
            ].map((option) => (
              <div
                key={option.value}
                className="flex items-center space-x-2 rounded-lg border p-2.5 hover:bg-muted/50 transition-colors"
              >
                <RadioGroupItem value={option.value} id={option.value} />
                <Label htmlFor={option.value} className="flex-1 cursor-pointer text-sm">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>
    </div>,

    // Sección 2: Historial Deportivo
    <div key="historial" className="space-y-4">
      <div className="space-y-1">
        <h3 className="font-semibold">SECCIÓN 2: Historial Deportivo</h3>
        <p className="text-xs text-muted-foreground">Tu experiencia previa</p>
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="deportePrevio" className="text-sm">
            7. ¿Has practicado algún deporte o actividad física anteriormente? *
          </Label>
          <Textarea
            id="deportePrevio"
            value={formData.deportePrevio}
            onChange={(e) => updateFormData("deportePrevio", e.target.value)}
            placeholder="Describe los deportes o actividades..."
            rows={3}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="tiempoPractica" className="text-sm">
            8. ¿Durante cuánto tiempo lo practicaste? *
          </Label>
          <Input
            id="tiempoPractica"
            value={formData.tiempoPractica}
            onChange={(e) => updateFormData("tiempoPractica", e.target.value)}
            placeholder="Ej: 2 años, 6 meses"
            className="h-9"
          />
        </div>
      </div>
    </div>,

    // Sección 3: Entrenamiento Actual
    <div key="actual" className="space-y-4">
      <div className="space-y-1">
        <h3 className="font-semibold">SECCIÓN 3: Entrenamiento Actual</h3>
        <p className="text-xs text-muted-foreground">Tu situación actual</p>
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <Label className="text-sm">9. ¿Actualmente estás entrenando? *</Label>
          <RadioGroup
            value={formData.entrenamientoActual}
            onValueChange={(value) => updateFormData("entrenamientoActual", value)}
            className="flex gap-3"
          >
            <div className="flex items-center space-x-2 rounded-lg border p-2.5 flex-1 hover:bg-muted/50 transition-colors">
              <RadioGroupItem value="si" id="entrena-si" />
              <Label htmlFor="entrena-si" className="cursor-pointer text-sm">
                Sí
              </Label>
            </div>
            <div className="flex items-center space-x-2 rounded-lg border p-2.5 flex-1 hover:bg-muted/50 transition-colors">
              <RadioGroupItem value="no" id="entrena-no" />
              <Label htmlFor="entrena-no" className="cursor-pointer text-sm">
                No
              </Label>
            </div>
          </RadioGroup>
        </div>

        {formData.entrenamientoActual === "si" && (
          <>
            <div className="space-y-1.5">
              <Label htmlFor="rutinaActual" className="text-sm">
                10. Describe tu rutina actual *
              </Label>
              <Textarea
                id="rutinaActual"
                value={formData.rutinaActual}
                onChange={(e) => updateFormData("rutinaActual", e.target.value)}
                placeholder="Describe tu rutina..."
                rows={2}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="diasEntrenamiento" className="text-sm">
                11. ¿Cuántos días entrenas a la semana? *
              </Label>
              <Input
                id="diasEntrenamiento"
                value={formData.diasEntrenamiento}
                onChange={(e) => updateFormData("diasEntrenamiento", e.target.value)}
                placeholder="Ej: 3 días"
                className="h-9"
              />
            </div>
          </>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="ejerciciosEvitar" className="text-sm">
            12. ¿Qué ejercicios prefieres evitar? *
          </Label>
          <Textarea
            id="ejerciciosEvitar"
            value={formData.ejerciciosEvitar}
            onChange={(e) => updateFormData("ejerciciosEvitar", e.target.value)}
            placeholder="Lista los ejercicios..."
            rows={2}
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-sm">13. ¿Dónde entrenas? *</Label>
          <RadioGroup
            value={formData.lugarEntrenamiento}
            onValueChange={(value) => updateFormData("lugarEntrenamiento", value)}
            className="space-y-1.5"
          >
            {[
              { value: "gimnasio", label: "Gimnasio" },
              { value: "casa", label: "En casa" },
              { value: "aireLibre", label: "Al aire libre" },
            ].map((option) => (
              <div
                key={option.value}
                className="flex items-center space-x-2 rounded-lg border p-2.5 hover:bg-muted/50 transition-colors"
              >
                <RadioGroupItem value={option.value} id={option.value} />
                <Label htmlFor={option.value} className="flex-1 cursor-pointer text-sm">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="dolorIncomodidad" className="text-sm">
            14. ¿Sientes dolor o limitación en alguna parte del cuerpo? *
          </Label>
          <Textarea
            id="dolorIncomodidad"
            value={formData.dolorIncomodidad}
            onChange={(e) => updateFormData("dolorIncomodidad", e.target.value)}
            placeholder="Describe cualquier molestia..."
            rows={2}
          />
        </div>
      </div>
    </div>,

    // Sección 4: Lesiones
    <div key="lesiones" className="space-y-4">
      <div className="space-y-1">
        <h3 className="font-semibold">SECCIÓN 4: Historial de Lesiones</h3>
        <p className="text-xs text-muted-foreground">Información sobre lesiones previas</p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="lesionesPrevia" className="text-sm">
          15. ¿Has tenido alguna lesión previa? Descríbela. *
        </Label>
        <Textarea
          id="lesionesPrevia"
          value={formData.lesionesPrevia}
          onChange={(e) => updateFormData("lesionesPrevia", e.target.value)}
          placeholder="Describe tus lesiones, cuándo ocurrieron y cómo te afectan..."
          rows={5}
        />
      </div>
    </div>,

    // Sección 5: Salud
    <div key="salud" className="space-y-4">
      <div className="space-y-1">
        <h3 className="font-semibold">SECCIÓN 5: Salud y Enfermedades</h3>
        <p className="text-xs text-muted-foreground">Tu estado de salud</p>
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="enfermedades" className="text-sm">
            16. ¿Tienes alguna enfermedad diagnosticada? *
          </Label>
          <Textarea
            id="enfermedades"
            value={formData.enfermedades}
            onChange={(e) => updateFormData("enfermedades", e.target.value)}
            placeholder="Ej: hipertensión, diabetes, problemas articulares..."
            rows={2}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="medicamentos" className="text-sm">
            17. ¿Tomas algún medicamento actualmente? *
          </Label>
          <Textarea
            id="medicamentos"
            value={formData.medicamentos}
            onChange={(e) => updateFormData("medicamentos", e.target.value)}
            placeholder="Lista los medicamentos..."
            rows={2}
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-sm">
            18. ¿Cómo calificas tu calidad de sueño? *{" "}
            <span className="text-xs text-muted-foreground">(1=Muy mala, 5=Excelente)</span>
          </Label>
          <RadioGroup
            value={formData.calidadSueno}
            onValueChange={(value) => updateFormData("calidadSueno", value)}
            className="flex justify-between gap-2"
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <div
                key={num}
                className="flex flex-col items-center space-y-1 rounded-lg border p-2 flex-1 hover:bg-muted/50 transition-colors"
              >
                <RadioGroupItem value={num.toString()} id={`sueno-${num}`} />
                <Label htmlFor={`sueno-${num}`} className="cursor-pointer font-semibold text-sm">
                  {num}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>
    </div>,

    // Sección 6: Disponibilidad
    <div key="disponibilidad" className="space-y-4">
      <div className="space-y-1">
        <h3 className="font-semibold">SECCIÓN 6: Disponibilidad</h3>
        <p className="text-xs text-muted-foreground">Tu tiempo para entrenar</p>
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="diasDisponibles" className="text-sm">
            19. ¿Cuántos días a la semana puedes entrenar? *
          </Label>
          <Input
            id="diasDisponibles"
            value={formData.diasDisponibles}
            onChange={(e) => updateFormData("diasDisponibles", e.target.value)}
            placeholder="Ej: 3, 4, 5 días"
            className="h-9"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="tiempoPorSesion" className="text-sm">
            20. ¿Cuánto tiempo por sesión? *
          </Label>
          <Input
            id="tiempoPorSesion"
            value={formData.tiempoPorSesion}
            onChange={(e) => updateFormData("tiempoPorSesion", e.target.value)}
            placeholder="Ej: 45 min, 1 hora"
            className="h-9"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-sm">21. ¿En qué horario prefieres entrenar? *</Label>
          <RadioGroup
            value={formData.horarioPreferido}
            onValueChange={(value) => updateFormData("horarioPreferido", value)}
            className="space-y-1.5"
          >
            {[
              { value: "manana", label: "Mañana" },
              { value: "tarde", label: "Tarde" },
              { value: "noche", label: "Noche" },
            ].map((option) => (
              <div
                key={option.value}
                className="flex items-center space-x-2 rounded-lg border p-2.5 hover:bg-muted/50 transition-colors"
              >
                <RadioGroupItem value={option.value} id={`horario-${option.value}`} />
                <Label htmlFor={`horario-${option.value}`} className="flex-1 cursor-pointer text-sm">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>
    </div>,

    // Sección 7: Objetivos
    <div key="objetivos" className="space-y-4">
      <div className="space-y-1">
        <h3 className="font-semibold">SECCIÓN 7: Objetivos</h3>
        <p className="text-xs text-muted-foreground">Tus metas y preferencias</p>
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="objetivoPrincipal" className="text-sm">
            22. ¿Cuál es tu objetivo principal? *
          </Label>
          <Textarea
            id="objetivoPrincipal"
            value={formData.objetivoPrincipal}
            onChange={(e) => updateFormData("objetivoPrincipal", e.target.value)}
            placeholder="Detalla tu objetivo: ganar músculo, perder grasa, salud..."
            rows={3}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="movimientoInseguridad" className="text-sm">
            23. ¿Algún movimiento te genera miedo? *
          </Label>
          <Textarea
            id="movimientoInseguridad"
            value={formData.movimientoInseguridad}
            onChange={(e) => updateFormData("movimientoInseguridad", e.target.value)}
            placeholder="Ej: sentadilla, peso muerto..."
            rows={2}
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-sm">24. ¿Te gustaría tener seguimiento? *</Label>
          <RadioGroup
            value={formData.seguimiento}
            onValueChange={(value) => updateFormData("seguimiento", value)}
            className="space-y-1.5"
          >
            {[
              { value: "semanal", label: "Semanal" },
              { value: "quincenal", label: "Quincenal" },
              { value: "mensual", label: "Mensual" },
            ].map((option) => (
              <div
                key={option.value}
                className="flex items-center space-x-2 rounded-lg border p-2.5 hover:bg-muted/50 transition-colors"
              >
                <RadioGroupItem value={option.value} id={`seguimiento-${option.value}`} />
                <Label htmlFor={`seguimiento-${option.value}`} className="flex-1 cursor-pointer text-sm">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="comentariosAdicionales" className="text-sm">
            25. ¿Algo más que quieras comentarme? *
          </Label>
          <Textarea
            id="comentariosAdicionales"
            value={formData.comentariosAdicionales}
            onChange={(e) => updateFormData("comentariosAdicionales", e.target.value)}
            placeholder="Cualquier información adicional que me ayude..."
            rows={3}
          />
        </div>
      </div>
    </div>,
  ]

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader className="pb-2">
          <DialogTitle className="sr-only">Evaluación de Entrenamiento</DialogTitle>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                Paso {currentSection + 1} de {totalSections}
              </span>
              <span>{Math.round(progress)}% completado</span>
            </div>
            <Progress value={progress} className="h-1.5" />
          </div>
        </DialogHeader>

        <div className="py-2">{sections[currentSection]}</div>

        <div className="flex justify-between pt-4 border-t">
          <Button variant="ghost" onClick={prevSection} disabled={currentSection === 0} className="gap-1" size="sm">
            <ChevronLeft className="h-4 w-4" />
            Anterior
          </Button>

          {currentSection === totalSections - 1 ? (
            <Button onClick={handleSubmit} className="gap-1" size="sm">
              <Send className="h-4 w-4" />
              Enviar a WhatsApp
            </Button>
          ) : (
            <Button onClick={nextSection} className="gap-1" size="sm">
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
