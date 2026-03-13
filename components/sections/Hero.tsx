"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { HERO } from "@/lib/constants";

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Fondo: gradiente + patrón de puntos SVG */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-bg)] via-[#0c1a2e] to-[var(--color-bg)]" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle, #334155 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />
      {/* Glow de acento */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 text-[var(--color-accent)] text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
          IA aplicada a ventas de Medicina Prepaga
        </motion.div>

        {/* Titular */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--color-text)] leading-tight mb-4"
        >
          {HERO.headline}
          <br />
          <span className="text-[var(--color-accent)]">{HERO.headlineAccent}</span>
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto mt-6 leading-relaxed"
        >
          {HERO.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <Button size="lg" onClick={() => scrollTo("agenda")}>
            {HERO.ctaPrimary}
          </Button>
          <Button size="lg" variant="outline" onClick={() => scrollTo("servicios")}>
            {HERO.ctaSecondary}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
