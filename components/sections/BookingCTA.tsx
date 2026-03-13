import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { BOOKING } from "@/lib/constants";
import { CalendarDays } from "lucide-react";

export default function BookingCTA() {
  return (
    <section id="agenda" className="py-24 px-6 relative overflow-hidden">
      {/* Glows de fondo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-cyan-400/5 rounded-full blur-2xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto text-center">
        <FadeIn>
          {/* Ícono */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/10 border border-violet-500/20 mb-8">
            <CalendarDays size={32} className="text-[var(--color-accent)]" />
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--color-text)] mb-6">
            {BOOKING.sectionTitle}
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg leading-relaxed mb-10">
            {BOOKING.body}
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          {/*
            ─────────────────────────────────────────────────────────────
            CALENDLY EMBED
            Para activar el widget inline de Calendly:
            1. Agregá este script en app/layout.tsx dentro de <head>:
               <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
            2. Reemplazá el <div id="calendly-cta"> por:
               <div
                 className="calendly-inline-widget w-full"
                 data-url="https://calendly.com/nexo-onedigital"
                 style={{ minWidth: "320px", height: "700px" }}
               />
            Por ahora usa el botón que abre Calendly en nueva pestaña.
            ─────────────────────────────────────────────────────────────
          */}
          <div id="calendly-embed" className="mb-8">
            <a
              href="https://calendly.com/nexo-onedigital"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg">{BOOKING.cta}</Button>
            </a>
          </div>

          {/* Urgencia sutil */}
          <p className="text-[var(--color-text-muted)] text-sm inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
            {BOOKING.disclaimer}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
