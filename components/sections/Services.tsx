"use client";

import { useState } from "react";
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
import FadeIn from "@/components/ui/FadeIn";
import ServiceModal from "@/components/ui/ServiceModal";
import { SERVICES } from "@/lib/constants";

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard,
  Calculator,
  Target,
  Zap,
  Plug,
};

type FeaturedService = typeof SERVICES.featured[number];

export default function Services() {
  const [selected, setSelected] = useState<FeaturedService | null>(null);

  return (
    <section id="servicios" className="py-24 px-6 bg-[var(--color-surface)]">
      <div className="divider-gradient mb-0 -mt-px" />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-[var(--color-accent)] text-sm font-semibold uppercase tracking-widest">
            Servicios
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--color-text)] mt-3 mb-4">
            {SERVICES.sectionTitle}
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg max-w-2xl mx-auto">
            {SERVICES.sectionSubtitle}
          </p>
        </FadeIn>

        {/* Bloque A — Cards protagonistas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {SERVICES.featured.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <FadeIn key={service.id} delay={i * 0.1}>
                <Card
                  featured
                  className="relative h-full"
                  footer={
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => setSelected(service)}
                    >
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
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/10 border border-violet-500/20 flex items-center justify-center mb-5">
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
              </FadeIn>
            );
          })}
        </div>

        {/* Bloque B — Servicios complementarios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SERVICES.complementary.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <FadeIn key={service.id} delay={0.3 + i * 0.1}>
                <div className="flex items-start gap-4 p-5 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)] hover:border-violet-500/30 transition-colors duration-200">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-cyan-500/10 flex items-center justify-center flex-shrink-0">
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
              </FadeIn>
            );
          })}
        </div>
      </div>

      {/* Modal de detalle */}
      <ServiceModal
        open={selected !== null}
        onClose={() => setSelected(null)}
        service={selected}
      />
    </section>
  );
}
