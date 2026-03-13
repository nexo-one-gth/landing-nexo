import Button from "@/components/ui/Button";
import { BOOKING } from "@/lib/constants";
import { CalendarDays } from "lucide-react";

export default function BookingCTA() {
  return (
    <section id="agenda" className="py-24 px-6 bg-[var(--color-surface)]">
      <div className="max-w-3xl mx-auto text-center">
        {/* Ícono decorativo */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 mb-8">
          <CalendarDays size={32} className="text-[var(--color-accent)]" />
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--color-text)] mb-6">
          {BOOKING.sectionTitle}
        </h2>
        <p className="text-[var(--color-text-muted)] text-lg leading-relaxed mb-10">
          {BOOKING.body}
        </p>

        {/* Embed de Calendly
            ─────────────────────────────────────────────────────────────────
            Para activar el widget de Calendly:
            1. Pegá el script de Calendly en app/layout.tsx (dentro de <head>)
            2. Reemplazá el <div> de abajo por:
               <div
                 className="calendly-inline-widget"
                 data-url="https://calendly.com/nexo-onedigital"
                 style={{ minWidth: "320px", height: "700px" }}
               />
            ─────────────────────────────────────────────────────────────────
        */}
        <div id="calendly-embed" className="mb-10">
          <a
            href="https://calendly.com/nexo-onedigital"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="lg">
              {BOOKING.cta}
            </Button>
          </a>
        </div>

        {/* Urgencia sutil */}
        <p className="text-[var(--color-text-muted)] text-sm flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
          {BOOKING.disclaimer}
        </p>
      </div>
    </section>
  );
}
