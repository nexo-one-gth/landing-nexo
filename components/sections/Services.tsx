"use client";

import {
  LayoutDashboard,
  Calculator,
  Target,
  Zap,
  Plug,
  BadgeCheck,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { SERVICES } from "@/lib/constants";

// Mapa de string → componente de ícono
const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard,
  Calculator,
  Target,
  Zap,
  Plug,
};

export default function Services() {
  return (
    <section id="servicios" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[var(--color-accent)] text-sm font-semibold uppercase tracking-widest">
            Servicios
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--color-text)] mt-3 mb-4">
            {SERVICES.sectionTitle}
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg max-w-2xl mx-auto">
            {SERVICES.sectionSubtitle}
          </p>
        </div>

        {/* Bloque A — Cards protagonistas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {SERVICES.featured.map((service) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <Card
                key={service.id}
                featured
                className="relative"
                footer={
                  <Button variant="outline" size="sm" className="w-full">
                    {service.cta}
                  </Button>
                }
              >
                {/* Badge */}
                <div className="flex items-center gap-2 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                    <BadgeCheck size={12} />
                    {service.badge}
                  </span>
                </div>

                {/* Ícono */}
                <div className="w-14 h-14 rounded-xl bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 flex items-center justify-center mb-5">
                  {Icon && <Icon size={28} className="text-[var(--color-accent)]" />}
                </div>

                {/* Texto */}
                <h3 className="text-xl font-bold text-[var(--color-text)] mb-3">
                  {service.name}
                </h3>
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Bloque B — Servicios complementarios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SERVICES.complementary.map((service) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <div
                key={service.id}
                className="flex items-start gap-4 p-5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-colors duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center flex-shrink-0">
                  {Icon && <Icon size={20} className="text-[var(--color-accent)]" />}
                </div>
                <div>
                  <h4 className="text-[var(--color-text)] font-semibold mb-1">
                    {service.name}
                  </h4>
                  <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
