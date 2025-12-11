import { Instagram } from "lucide-react"
import { CONTACT } from "@/lib/constants"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-10 md:py-12 bg-black border-t border-neutral-800" role="contentinfo">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold text-lg text-white">HENRY CASTILLO</p>
            <p className="text-sm text-neutral-400">Entrenador Personal & Online</p>
          </div>

          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-neutral-400 hover:text-primary transition-colors"
            aria-label="Visitar perfil de Instagram (abre en nueva ventana)"
          >
            <Instagram className="h-5 w-5" aria-hidden="true" />
            <span className="text-sm">{CONTACT.instagramHandle}</span>
          </a>

          <p className="text-sm text-neutral-500 text-center md:text-right">
            © {currentYear}{" "}
            <a
              href="https://www.cesarreyesjaramillo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors underline underline-offset-2"
              aria-label="Visitar sitio de César Reyes (abre en nueva ventana)"
            >
              César Reyes
            </a>
            . Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
