"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { NAV } from "@/lib/constants";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-[var(--color-bg)]/85 border-b border-[var(--color-border)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center">
          <Image
            src="/logo-nexo.png"
            alt="NEXO"
            width={110}
            height={40}
            priority
            className="object-contain mix-blend-screen"
          />
        </a>

        {/* Links desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA desktop */}
        <div className="hidden md:block">
          <Button
            size="sm"
            onClick={() =>
              document.getElementById("agenda")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            {NAV.cta}
          </Button>
        </div>

        {/* Hamburger mobile */}
        <button
          className="md:hidden text-[var(--color-text)] p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menú mobile */}
      {menuOpen && (
        <div className="md:hidden bg-[var(--color-surface)] border-b border-[var(--color-border)] px-6 pb-6">
          <nav className="flex flex-col gap-4 pt-4">
            {NAV.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
            <Button
              size="sm"
              className="mt-2 w-full"
              onClick={() => {
                setMenuOpen(false);
                document.getElementById("agenda")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {NAV.cta}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
