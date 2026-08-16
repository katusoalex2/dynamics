import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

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
  { name: "LinkedIn", href: "#" },
  { name: "Twitter / X", href: "#" },
];

export default function Footer() {
  return (
    <footer className="flex flex-col items-center gap-14 pt-28 lg:pt-32 pb-10 bg-white border-t border-[var(--color-brand-border)] overflow-hidden">
      {/* CTA headline block */}
      <div className="container space-y-4 text-center max-w-3xl px-4">
        <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-[var(--color-brand-text)]">
          Ready to build Africa&apos;s{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-blue)] to-blue-400">
            next generation?
          </span>
        </h2>
        <p className="text-[var(--color-brand-text-muted)] mx-auto max-w-xl leading-relaxed">
          Partner with Luna Dynamics to co-develop, invest in, and deploy engineering solutions that shape the continent&apos;s industrial future.
        </p>
        <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 mt-6 w-full max-w-sm sm:max-w-none sm:justify-center items-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-2 xs:px-4 sm:px-7 py-3.5 bg-[var(--color-brand-blue)] hover:bg-[var(--color-brand-blue-hover)] text-white font-semibold transition-all duration-300 gap-2 shadow-md text-xs xs:text-sm sm:text-base text-center"
          >
            Start Conversation
          </Link>
          <Link
            href="/partnerships"
            className="inline-flex items-center justify-center px-2 xs:px-4 sm:px-7 py-3.5 border border-[var(--color-brand-border)] text-[var(--color-brand-text)] font-semibold hover:border-[var(--color-brand-blue)] hover:text-[var(--color-brand-blue)] transition-all duration-300 gap-2 text-xs xs:text-sm sm:text-base text-center"
          >
            View Partnerships
          </Link>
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
