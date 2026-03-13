import Image from "next/image";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { SITE, FOOTER } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-bg)] border-t border-[var(--color-border)] py-12 px-6">
      <div className="divider-gradient mb-12 -mt-px" />
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Logo + copyright */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <Image
            src="/logo-nexo.png"
            alt="NEXO"
            width={90}
            height={32}
            className="object-contain mix-blend-screen"
          />
          <p className="text-[var(--color-text-muted)] text-sm">{FOOTER.copyright}</p>
        </div>

        {/* Links legales */}
        <div className="flex gap-6">
          {FOOTER.legal.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] text-sm transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Redes + email */}
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${SITE.email}`}
            aria-label="Email"
            className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
          >
            <Mail size={20} />
          </a>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
          >
            <Instagram size={20} />
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
