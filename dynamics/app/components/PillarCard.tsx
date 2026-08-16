"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface PillarCardProps {
  title: string;
  description: string;
  href: string;
  reverse?: boolean;
  imageClass: string;
  accent?: string;
  badgeLabel?: string;
  checks?: string[];
}

export default function PillarCard({
  title,
  description,
  href,
  reverse = false,
  imageClass,
  accent = "#1240AB",
  badgeLabel,
  checks = [],
}: PillarCardProps) {
  return (
    <section
      className={`py-20 md:py-28 relative overflow-hidden ${
        reverse ? "bg-white" : "bg-[var(--color-brand-bg)]"
      }`}
    >
      {/* Subtle section glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[50vh] rounded-full blur-[120px] opacity-25 pointer-events-none"
        style={{ background: accent }}
      />

      <div className="container-custom relative z-10">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}
        >
          {/* ── Content side ── */}
          <div className={reverse ? "lg:order-2" : "lg:order-1"}>
            <ScrollReveal type="up">
              {/* Badge */}
              {badgeLabel && (
                <span
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-widest uppercase mb-4 border"
                  style={{
                    color: accent,
                    background: `${accent}15`,
                    borderColor: `${accent}30`,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: accent }}
                  />
                  {badgeLabel}
                </span>
              )}

              <h2 className="text-h2 text-[var(--color-brand-text)] mb-5">
                {title}
              </h2>

              <p className="text-lg text-[var(--color-brand-text-muted)] mb-7 leading-relaxed">
                {description}
              </p>

              {/* Check list */}
              {checks.length > 0 && (
                <ul className="space-y-3 mb-8">
                  {checks.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[var(--color-brand-text-muted)]"
                    >
                      <CheckCircle
                        size={18}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <Link
                href={href}
                className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full border-2 transition-all duration-300 group"
                style={{
                  color: accent,
                  borderColor: accent,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = accent;
                  (e.currentTarget as HTMLElement).style.color = "white";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                  (e.currentTarget as HTMLElement).style.color = accent;
                }}
              >
                Explore Solutions
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </ScrollReveal>
          </div>

          {/* ── Visual side ── */}
          <div className={reverse ? "lg:order-1" : "lg:order-2"}>
            <ScrollReveal type="fade" delay={200}>
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                {/* Real background photo */}
                <div className={`absolute inset-0 ${imageClass}`} />

                {/* Bottom gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Title label chip at bottom-left */}
                <div className="absolute bottom-5 left-5">
                  <span
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold backdrop-blur-md border border-white/20"
                    style={{ background: `${accent}CC` }}
                  >
                    {badgeLabel || title.split("&")[0].trim()}
                  </span>
                </div>

                {/* Ring */}
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
