"use client";

import { ReactNode } from "react";

interface CardProps {
  /** Contenido principal */
  children: ReactNode;
  /** Slot opcional para el header de la card */
  header?: ReactNode;
  /** Slot opcional para el footer de la card */
  footer?: ReactNode;
  /** Versión destacada con borde de acento */
  featured?: boolean;
  /** Clases adicionales */
  className?: string;
}

export default function Card({
  children,
  header,
  footer,
  featured = false,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl bg-[var(--color-surface)] border
        ${featured ? "border-[var(--color-primary)]/40 shadow-xl shadow-sky-500/10" : "border-[var(--color-border)]"}
        flex flex-col transition-all duration-300 hover:-translate-y-1
        hover:border-[var(--color-primary)]/50 hover:shadow-lg hover:shadow-sky-500/10
        ${className}
      `}
    >
      {header && <div className="p-6 pb-0">{header}</div>}
      <div className="p-6 flex-1">{children}</div>
      {footer && <div className="p-6 pt-0">{footer}</div>}
    </div>
  );
}
