"use client";

import {
  LayoutDashboard, Calculator, Target,
  Users, Kanban, BellRing, BarChart2, Smartphone, Lock,
  Zap, FileText, RefreshCw, SlidersHorizontal, Share2,
  Filter, TrendingUp, MapPin, UserCheck, Download,
} from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard, Calculator, Target,
  Users, Kanban, BellRing, BarChart2, Smartphone, Lock,
  Zap, FileText, RefreshCw, SlidersHorizontal, Share2,
  Filter, TrendingUp, MapPin, UserCheck, Download,
};

interface ServiceModalProps {
  open: boolean;
  onClose: () => void;
  service: {
    icon: string;
    name: string;
    badge: string;
    modal: {
      tagline: string;
      body: string;
      features: { icon: string; text: string }[];
      highlight: string;
    };
  } | null;
}

export default function ServiceModal({ open, onClose, service }: ServiceModalProps) {
  if (!service) return null;

  const HeaderIcon = ICON_MAP[service.icon];

  return (
    <Modal open={open} onClose={onClose}>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6 pr-8">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
            {HeaderIcon && <HeaderIcon size={26} className="text-[var(--color-accent)]" />}
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
              {service.badge}
            </span>
            <h2 className="text-2xl font-extrabold text-[var(--color-text)]">
              {service.name}
            </h2>
            <p className="text-[var(--color-accent)] text-sm font-medium mt-0.5">
              {service.modal.tagline}
            </p>
          </div>
        </div>

        {/* Descripción */}
        <p className="text-[var(--color-text-muted)] leading-relaxed mb-8">
          {service.modal.body}
        </p>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {service.modal.features.map((f, i) => {
            const FIcon = ICON_MAP[f.icon];
            return (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border)]"
              >
                <div className="w-7 h-7 rounded-lg bg-violet-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  {FIcon && <FIcon size={14} className="text-violet-400" />}
                </div>
                <p className="text-sm text-[var(--color-text-muted)] leading-snug">{f.text}</p>
              </div>
            );
          })}
        </div>

        {/* Highlight quote */}
        <div className="border-l-2 border-[var(--color-primary)] pl-4 mb-8">
          <p className="text-[var(--color-text)] text-sm italic leading-relaxed">
            "{service.modal.highlight}"
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            size="md"
            className="flex-1"
            onClick={() => {
              onClose();
              document.getElementById("agenda")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Quiero saber más — Agendar Demo
          </Button>
          <Button size="md" variant="outline" onClick={onClose}>
            Volver
          </Button>
        </div>
      </div>
    </Modal>
  );
}
