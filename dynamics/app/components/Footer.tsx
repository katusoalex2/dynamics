import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";

const FOOTER_NAV = [
  { name: "About", href: "/about" },
  { name: "Solutions", href: "/solutions" },
  { name: "Partnerships", href: "/partnerships" },
  { name: "Careers", href: "/careers" },
  { name: "News", href: "/news" },
  { name: "Contact", href: "/contact" },
];

const FOOTER_LEGAL = [
  { name: "Privacy Policy", href: "/legal/privacy" },
  { name: "Terms of Use", href: "/legal/terms" },
];

const SOCIAL = [
  { name: "LinkedIn", href: "http://linkedin.com/company/lunadynamics" },
  { name: "Instagram", href: "https://instagram.com/luna_dynamics?xtok=ZXdsdHh1NmVmbTJy" },
];

export default function Footer() {
  return (
    <footer className="flex flex-col items-center gap-14 pt-20 lg:pt-24 pb-12 bg-white border-t border-[var(--color-brand-border)] overflow-hidden">
      {/* ══════════════════════════════════════════════════════
          EXECUTIVE CTA & CONTACT SECTION (Clean White Background)
      ══════════════════════════════════════════════════════ */}
      <div className="container-custom px-4 md:px-8 max-w-4xl mx-auto text-center">
        {/* Main Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-[var(--color-brand-text)] leading-[1.15] mb-4">
          Ready to build Africa&apos;s{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-blue)] via-blue-600 to-blue-400">
            next generation?
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-[var(--color-brand-text-muted)] text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8">
          Partner with Luna Dynamics to co-develop, invest in, and deploy engineering solutions that shape the continent&apos;s industrial future.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-[var(--color-brand-blue)] hover:bg-[var(--color-brand-blue-hover)] text-white font-semibold rounded-xl transition-all duration-300 gap-2 shadow-lg shadow-blue-900/20 hover:shadow-xl hover:-translate-y-0.5 text-sm sm:text-base"
          >
            Start Conversation
            <ArrowRight size={17} />
          </Link>
          <Link
            href="/partnerships"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-white border border-[var(--color-brand-border)] text-[var(--color-brand-text)] hover:border-[var(--color-brand-blue)] hover:text-[var(--color-brand-blue)] hover:bg-[var(--color-brand-blue-pale)]/50 font-semibold rounded-xl transition-all duration-300 gap-2 text-sm sm:text-base shadow-xs hover:-translate-y-0.5"
          >
            View Partnerships
          </Link>
        </div>

        {/* Professional Contact Cards Below Buttons */}
        <div className="pt-8 border-t border-[var(--color-brand-border-light)]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 text-left">
            {/* Phone Card */}
            <div className="group p-5 rounded-2xl bg-white border border-[var(--color-brand-border)] hover:border-[var(--color-brand-blue)]/60 hover:shadow-md transition-all duration-300 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[var(--color-brand-blue-pale)] text-[var(--color-brand-blue)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                <Phone size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--color-brand-text-light)] mb-1">
                  Direct Lines
                </p>
                <a
                  href="tel:+254712457453"
                  className="block text-sm font-semibold text-[var(--color-brand-text)] hover:text-[var(--color-brand-blue)] transition-colors truncate"
                >
                  +254 712 457453
                </a>
                <a
                  href="tel:+254797344147"
                  className="block text-sm font-semibold text-[var(--color-brand-text)] hover:text-[var(--color-brand-blue)] transition-colors truncate"
                >
                  +254 797 344 147
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="group p-5 rounded-2xl bg-white border border-[var(--color-brand-border)] hover:border-[var(--color-brand-blue)]/60 hover:shadow-md transition-all duration-300 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[var(--color-brand-blue-pale)] text-[var(--color-brand-blue)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                <Mail size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--color-brand-text-light)] mb-1">
                  Email Inquiries
                </p>
                <a
                  href="mailto:info.lunadynamics@gmail.com"
                  className="block text-sm font-semibold text-[var(--color-brand-text)] hover:text-[var(--color-brand-blue)] transition-colors break-all"
                >
                  info.lunadynamics@gmail.com
                </a>
                <p className="text-xs text-[var(--color-brand-text-muted)] mt-1">
                  Mon–Fri • 8:00 AM – 5:00 PM
                </p>
              </div>
            </div>

            {/* Location Card */}
            <div className="group p-5 rounded-2xl bg-white border border-[var(--color-brand-border)] hover:border-red-300 hover:shadow-md transition-all duration-300 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-[var(--color-brand-red)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                <MapPin size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--color-brand-text-light)] mb-1">
                  Headquarters
                </p>
                <p className="text-sm font-semibold text-[var(--color-brand-text)]">
                  Thika Road, Kenyatta University
                </p>
                <p className="text-xs text-[var(--color-brand-text-muted)] mt-1">
                  Nairobi, Kenya
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="container flex flex-col items-center gap-5 px-4">
        <ul className="flex flex-wrap items-center justify-center gap-6">
          {FOOTER_NAV.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="text-sm font-medium text-[var(--color-brand-text-muted)] transition-colors hover:text-[var(--color-brand-blue)]"
              >
                {item.name}
              </Link>
            </li>
          ))}
          {SOCIAL.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-0.5 text-sm font-medium text-[var(--color-brand-text-muted)] hover:text-[var(--color-brand-blue)] transition-colors"
              >
                {item.name} <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap items-center justify-center gap-6">
          {FOOTER_LEGAL.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="text-xs text-[var(--color-brand-text-light)] transition-opacity hover:opacity-75"
              >
                {item.name}
              </Link>
            </li>
          ))}
          <li>
            <span className="text-xs text-[var(--color-brand-text-light)]">
              © {new Date().getFullYear()} Luna Dynamics
            </span>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
