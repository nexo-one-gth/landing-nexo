"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { HERO } from "@/lib/constants";

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Fondo base */}
      <div className="absolute inset-0 bg-[var(--color-bg)]" />

      {/* Patrón de puntos */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle, #334155 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Glow violeta izquierda */}
      <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
      {/* Glow cyan derecha */}
      <div className="absolute bottom-1/4 -right-40 w-[400px] h-[400px] bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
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
          <span className="gradient-text">{HERO.headlineAccent}</span>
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

        {/* Stats rápidas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-3 gap-8 mt-20 pt-10 border-t border-[var(--color-border)]"
        >
          {[
            { value: "3x", label: "más velocidad de cotización" },
            { value: "100%", label: "datos centralizados" },
            { value: "0", label: "hojas de cálculo" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-extrabold gradient-text">{stat.value}</p>
              <p className="text-[var(--color-text-muted)] text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
