"use client";

import { ReactNode, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const BACKGROUND_SLIDES = [
  "bg-hero-aero",
  "bg-hero-energy",
  "bg-hero-mfg",
  "bg-hero-rnd",
];

export default function AuthLayout({ children }: { children: ReactNode }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center overflow-hidden auth-scene">
      {/* ── Background Sliding Image Panels ── */}
      <div className="absolute inset-0 z-0">
        {BACKGROUND_SLIDES.map((slide, index) => (
          <div
            key={index}
            className={`hero-panel ${slide} ${
              index === currentSlide ? "active" : ""
            }`}
          />
        ))}
      </div>

      {/* ── Dark Blue Fading Overlay ── */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#050D24]/90 via-[#0B1A48]/85 to-[#050D24]/95 z-0 pointer-events-none" />

      {/* Grid overlay */}
      <div className="absolute inset-0 auth-grid-overlay pointer-events-none z-0" />

      {/* Floating ambient orbs */}
      <div className="auth-orb auth-orb-1 z-0" />
      <div className="auth-orb auth-orb-2 z-0" />
      <div className="auth-orb auth-orb-3 z-0" />

      {/* Subtle animated particles */}
      <div className="auth-particles pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`auth-particle auth-particle-${i + 1}`} />
        ))}
      </div>

      {/* ── Floating Auth Card ── */}
      <div className="relative z-10 w-full mx-6 sm:mx-10 md:mx-16 lg:mx-24 xl:mx-32 max-w-5xl auth-card">
        <div className="flex min-h-[560px] overflow-hidden rounded-3xl shadow-2xl auth-card-shadow">

          {/* Left pane: Branding */}
          <div className="hidden lg:flex lg:w-[45%] relative flex-col bg-gradient-to-br from-[#080E28]/95 via-[#0B1740]/90 to-[#0A194A]/95 p-10 overflow-hidden">
            {/* Ambient glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#1240AB]/30 blur-[90px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#2A5AE8]/20 blur-[80px] rounded-full pointer-events-none" />
            {/* Fine dot pattern */}
            <div className="absolute inset-0 auth-dot-pattern opacity-20 pointer-events-none" />

            {/* Logo */}
            <div className="relative z-10">
              <Link
                href="/"
                className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-blue)] rounded-md"
              >
                <div className="relative w-44 h-11">
                  <Image
                    src="/logos/LUNA_DYNAMICS_LOGO.png"
                    alt="Luna Dynamics Logo"
                    fill
                    sizes="(max-width: 768px) 100vw, 180px"
                    className="object-contain object-left brightness-0 invert"
                  />
                </div>
              </Link>
            </div>

            {/* Hero text */}
            <div className="relative z-10 flex-1 flex flex-col justify-center pr-8 pb-16">
              <h1 className="font-display font-bold text-white text-4xl md:text-5xl mb-6 leading-tight tracking-tight">
                Engineering Africa&apos;s <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">Hardest Challanges</span>
              </h1>
              <p className="text-white/70 max-w-md text-lg leading-relaxed">
                Welcome to Luna Dynamics. Sign in to access your tools, project dashboards and secure communications.
              </p>
            </div>
          </div>

          {/* Right pane: Auth forms */}
          <div className="flex-1 flex flex-col justify-center bg-white px-8 sm:px-10 lg:px-12 py-10 relative">
            {/* Mobile-only logo */}
            <div className="lg:hidden flex justify-center mb-8">
              <Link href="/" className="inline-block">
                <div className="relative w-44 h-11">
                  <Image
                    src="/logos/LUNA_DYNAMICS_LOGO.png"
                    alt="Luna Dynamics Logo"
                    fill
                    sizes="(max-width: 768px) 100vw, 180px"
                    className="object-contain"
                  />
                </div>
              </Link>
            </div>

            <div className="w-full max-w-sm mx-auto">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
