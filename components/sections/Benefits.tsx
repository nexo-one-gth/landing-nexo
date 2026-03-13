import { FolderOpen, GitBranch, ShieldCheck, TrendingUp } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { BENEFITS } from "@/lib/constants";

const ICON_MAP: Record<string, React.ElementType> = {
  FolderOpen,
  GitBranch,
  ShieldCheck,
  TrendingUp,
};

export default function Benefits() {
  return (
    <section id="beneficios" className="py-24 px-6 bg-[var(--color-surface)]">
      <div className="divider-gradient -mt-px mb-0" />
      <div className="max-w-6xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span className="text-[var(--color-accent)] text-sm font-semibold uppercase tracking-widest">
            Beneficios
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--color-text)] mt-3">
            {BENEFITS.sectionTitle}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.items.map((item, i) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="flex flex-col items-start p-6 rounded-2xl bg-[var(--color-surface-2)] border border-[var(--color-border)] hover:border-violet-500/40 transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/10 border border-violet-500/20 flex items-center justify-center mb-5">
                    {Icon && <Icon size={22} className="text-[var(--color-accent)]" />}
                  </div>
                  <h3 className="text-[var(--color-text)] font-bold mb-2">{item.title}</h3>
                  <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
