'use client';

import { useState, useEffect } from 'react';

type Section = { id: string; title: string };

export default function PrivacyTOC({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState('');

  // Highlight the section currently in view
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: '-30% 0px -60% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [sections]);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
  };

  return (
    <aside className="hidden lg:block w-72 flex-shrink-0">
      <div className="sticky top-28">
        <div className="bg-white border border-[var(--color-brand-border)] rounded-2xl shadow-sm p-6">
          <p className="text-xs font-semibold font-mono uppercase tracking-widest text-[var(--color-brand-text-light)] mb-4">
            Table of Contents
          </p>
          <nav className="space-y-1">
            {sections.map(({ id, title }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => scrollTo(e, id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active === id
                    ? 'bg-[var(--color-brand-blue-pale)] text-[var(--color-brand-blue)]'
                    : 'text-[var(--color-brand-text-muted)] hover:bg-[var(--color-brand-surface-inset)] hover:text-[var(--color-brand-text)]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors ${
                    active === id ? 'bg-[var(--color-brand-blue)]' : 'bg-[var(--color-brand-border)]'
                  }`}
                />
                {title}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
