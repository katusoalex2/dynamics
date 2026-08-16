"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight, ChevronDown, Plane, Zap, Settings2, FlaskConical } from "lucide-react";
import { usePathname } from "next/navigation";

const SOLUTIONS = [
  {
    title: "Aerospace & Autonomous Systems",
    desc: "Drones, autonomous logistics, and intelligent aerial solutions pushing Africa's boundaries.",
    href: "/solutions/aerospace",
    Icon: Plane,
    color: "from-blue-600 to-blue-800",
    tag: "Aerospace",
  },
  {
    title: "Energy & Sustainability",
    desc: "Smart microgrids, battery storage, and resilient power infrastructure.",
    href: "/solutions/energy",
    Icon: Zap,
    color: "from-emerald-500 to-teal-700",
    tag: "Energy",
  },
  {
    title: "Engineering & Manufacturing",
    desc: "Precision machining, additive manufacturing, and scalable production.",
    href: "/solutions/engineering",
    Icon: Settings2,
    color: "from-slate-500 to-blue-700",
    tag: "Manufacturing",
  },
  {
    title: "Research & Innovation",
    desc: "Pioneering R&D collaborations and emerging technology initiatives.",
    href: "/solutions/research",
    Icon: FlaskConical,
    color: "from-violet-600 to-blue-700",
    tag: "Research",
  },
];

interface NavbarProps {
  heroMode?: boolean;
}

export default function Navbar({ heroMode = false }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };

  const scheduledClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 180);
  };

  const navLinkClass = heroMode
    ? "text-sm font-semibold text-white/90 hover:text-white transition-colors nav-link-underline"
    : "text-sm font-semibold text-[var(--color-brand-text-muted)] hover:text-[var(--color-brand-blue)] transition-colors nav-link-underline";

  return (
    <>
      {/* ═══════════════════════════════════════════
          MAIN NAV — hero overlay OR sticky white bar
      ═══════════════════════════════════════════ */}
      <nav
        ref={navRef}
        className={heroMode ? "hero-nav" : "site-navbar"}
        aria-label="Main navigation"
        onMouseLeave={scheduledClose}
      >
        <div
          className="container-custom flex items-center justify-between"
          style={{ minHeight: heroMode ? undefined : 72 }}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-blue)] rounded-md"
          >
            <div className="relative w-24 h-12 flex items-center justify-center">
              <Image
                src="/logos/LUNA_DYNAMICS_LOGO.png"
                alt="Luna Dynamics Logo"
                fill
                sizes="(max-width: 768px) 100vw, 200px"
                className={`object-contain ${heroMode ? "brightness-200" : ""}`}
                priority
              />
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {/* Solutions — hover triggers mega-menu */}
            <button
              className={`${navLinkClass} flex items-center gap-1 bg-transparent border-0 cursor-pointer`}
              onMouseEnter={openMega}
              onClick={() => setMegaOpen((v) => !v)}
              aria-expanded={megaOpen}
              aria-haspopup="true"
            >
              Solutions
              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Resources — dropdown */}
            <div className="relative group">
              <button
                className={`${navLinkClass} flex items-center gap-1 bg-transparent border-0 cursor-pointer`}
                aria-haspopup="true"
              >
                Resources
                <ChevronDown size={15} className="transition-transform duration-300 group-hover:rotate-180" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 rounded-xl bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl opacity-0 translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 p-2">
                <Link href="/services" className="block px-4 py-2.5 text-sm font-semibold text-[var(--color-brand-text)] hover:text-[var(--color-brand-blue)] hover:bg-[var(--color-brand-blue-pale)] rounded-lg transition-colors">Services</Link>
                <Link href="/projects" className="block px-4 py-2.5 text-sm font-semibold text-[var(--color-brand-text)] hover:text-[var(--color-brand-blue)] hover:bg-[var(--color-brand-blue-pale)] rounded-lg transition-colors">Projects</Link>
              </div>
            </div>

            <Link href="/about" className={navLinkClass}>About</Link>
            <Link href="/news" className={navLinkClass}>News</Link>
            <Link href="/careers" className={navLinkClass}>Careers</Link>

            <Link
              href="/auth/login"
              className={heroMode ? "btn-white py-2 px-5 text-sm" : "btn-primary py-2 px-5 text-sm"}
            >
              Get Started
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-blue)] ${
              heroMode ? "text-white" : "text-[var(--color-brand-text)]"
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* ══════════════════════════════════════
            MEGA MENU DROPDOWN
        ══════════════════════════════════════ */}
        <div
          className={`mega-dropdown ${megaOpen ? "open" : ""}`}
          onMouseEnter={openMega}
          onMouseLeave={scheduledClose}
          aria-hidden={!megaOpen}
        >
          <div className="mega-glass-panel max-w-5xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-5 border-b border-gray-100 pb-4">
              <span className="text-xs font-semibold text-[var(--color-brand-text-muted)] uppercase tracking-widest">
                Our Capabilities
              </span>
              <Link
                href="/solutions"
                className="text-xs font-semibold text-[var(--color-brand-blue)] hover:underline"
                onClick={() => setMegaOpen(false)}
              >
                View all →
              </Link>
            </div>

            {/* 4-column cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
              {SOLUTIONS.map((s) => (
                <Link
                  key={s.title}
                  href={s.href}
                  className="solutions-card group"
                  onClick={() => setMegaOpen(false)}
                >
                  {/* Icon */}
                  <div className={`icon-wrap bg-gradient-to-br ${s.color} mb-3`}>
                    <s.Icon size={18} strokeWidth={1.8} />
                  </div>
                  {/* Tag */}
                  <span className="text-[10px] font-mono font-bold text-[var(--color-brand-blue)] uppercase tracking-widest mb-1 block">
                    {s.tag}
                  </span>
                  {/* Title */}
                  <h3 className="font-display font-bold text-[var(--color-brand-text)] text-sm leading-tight mb-2">
                    {s.title}
                  </h3>
                  {/* Desc */}
                  <p className="text-xs text-[var(--color-brand-text-muted)] leading-relaxed mb-3 flex-1">
                    {s.desc}
                  </p>
                  {/* Arrow */}
                  <span className="flex items-center gap-1 text-xs font-semibold text-[var(--color-brand-blue)] card-arrow mt-auto">
                    Explore <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>

            {/* Bottom strip */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <p className="text-xs text-[var(--color-brand-text-muted)]">
                Engineering Africa&apos;s next generation of solutions.
              </p>
              <Link
                href="/solutions"
                className="btn-primary py-2 px-5 text-xs"
                onClick={() => setMegaOpen(false)}
              >
                View All Solutions
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* ══════════════════════════════════════
          MOBILE FULL-SCREEN MENU
      ══════════════════════════════════════ */}
      <div
        className={`fixed inset-0 z-[90] bg-white pt-8 px-6 md:hidden transition-transform duration-300 ease-in-out overflow-y-auto ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        {/* Mobile header */}
        <div className="flex items-center justify-between mb-10">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="relative w-24 h-12">
              <Image src="/logos/LUNA_DYNAMICS_LOGO.png" alt="Luna Dynamics" fill sizes="(max-width: 768px) 100vw, 200px" className="object-contain" />
            </div>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-[var(--color-brand-text)] p-2 rounded-md"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Nav links */}
        <div className="flex flex-col gap-1 mb-8">
          {[
            { name: "Solutions", href: "/solutions" },
            { name: "Services", href: "/services" },
            { name: "Projects", href: "/projects" },
            { name: "About", href: "/about" },
            { name: "News", href: "/news" },
            { name: "Careers", href: "/careers" },
          ].map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center justify-between py-4 text-xl font-display font-bold text-[var(--color-brand-text)] border-b border-[var(--color-brand-border)] hover:text-[var(--color-brand-blue)] transition-colors group"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
              <ArrowRight size={20} className="text-[var(--color-brand-text-muted)] group-hover:text-[var(--color-brand-blue)] transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>

        {/* Mobile solution sub-grid */}
        <p className="text-xs font-mono font-semibold text-[var(--color-brand-text-light)] uppercase tracking-widest mb-4">
          Solutions
        </p>
        <div className="grid grid-cols-2 gap-3 mb-16">
          {SOLUTIONS.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="flex flex-col gap-2 p-4 rounded-xl border border-[var(--color-brand-border)] hover:border-[var(--color-brand-blue)] hover:bg-[var(--color-brand-blue-pale)] transition-all"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center text-white`}>
                <s.Icon size={16} strokeWidth={1.8} />
              </div>
              <span className="text-sm font-bold text-[var(--color-brand-text)] leading-tight">
                {s.title.split("&")[0].trim()}
              </span>
            </Link>
          ))}
        </div>

        <div className="sticky bottom-0 bg-white pt-4 pb-8">
          <Link
            href="/auth/login"
            className="btn-primary w-full py-4 text-center justify-center text-base rounded-xl"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get Started
          </Link>
        </div>
      </div>
    </>
  );
}
