import FadeIn from "@/components/ui/FadeIn";
import { ABOUT } from "@/lib/constants";

export default function About() {
  return (
    <section id="nosotros" className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <FadeIn>
          <span className="text-[var(--color-accent)] text-sm font-semibold uppercase tracking-widest">
            Nosotros
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--color-text)] mt-3 mb-8">
            {ABOUT.sectionTitle}
          </h2>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p className="text-[var(--color-text-muted)] text-lg leading-relaxed">
            {ABOUT.body}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
