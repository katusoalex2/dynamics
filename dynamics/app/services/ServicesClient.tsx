'use client';
import { useState } from 'react';
import { ChevronDown, ArrowRight, Settings } from 'lucide-react';

interface Service {
  _id: string;
  n: string;
  name: string;
  category: string;
  color: string;
  summary: string;
  details: string;
  steps: string[];
  outcomes: string[];
}

export default function ServicesClient({ services }: { services: Service[] }) {
  const [open, setOpen] = useState<string | null>(services[0]?._id || null);

  if (!services || services.length === 0) {
    return (
      <div className="py-24 text-center rounded-3xl border border-[var(--color-brand-border)] bg-gradient-to-b from-white to-[var(--color-brand-surface-inset)]">
        <div className="w-20 h-20 bg-[var(--color-brand-blue-pale)] rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
          <Settings size={32} className="text-[var(--color-brand-blue)] animate-spin-slow" />
        </div>
        <h3 className="text-2xl font-bold text-[var(--color-brand-text)] mb-3">Service Catalog Updating</h3>
        <p className="text-[var(--color-brand-text-muted)] max-w-md mx-auto mb-8">
          We are currently integrating new service capabilities into our digital portfolio. 
          Please check back shortly or contact our engineering team directly.
        </p>
        <a href="/contact" className="btn-primary inline-flex">
          Contact Engineering Team <ArrowRight size={16} />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {services.map((svc, idx) => {
        const numStr = (idx + 1).toString().padStart(2, '0');
        return (
          <div key={svc._id}
            className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
              open === svc._id ? 'border-[var(--color-brand-blue)] shadow-lg' : 'border-[var(--color-brand-border)] bg-white'
            }`}>
            <button className="w-full flex items-center gap-5 p-6 text-left group" onClick={() => setOpen(open === svc._id ? null : svc._id)}>
              <span className="font-mono text-sm font-bold text-[var(--color-brand-text-light)] w-8 flex-shrink-0">{numStr}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-0.5">
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest" style={{ color: svc.color || '#1240AB' }}>{svc.category}</span>
                </div>
                <h3 className={`font-bold text-lg transition-colors ${open === svc._id ? 'text-[var(--color-brand-text)]' : 'text-[var(--color-brand-text-muted)] group-hover:text-[var(--color-brand-text)]'}`}>
                  {svc.name}
                </h3>
                {open !== svc._id && <p className="text-sm text-[var(--color-brand-text-muted)] mt-1 hidden sm:block">{svc.summary}</p>}
              </div>
              <div className="w-9 h-9 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300"
                style={open === svc._id ? { background: svc.color || '#1240AB', borderColor: svc.color || '#1240AB' } : { borderColor: 'var(--color-brand-border)' }}>
                <ChevronDown size={16} className={`transition-transform duration-300 ${open === svc._id ? 'rotate-180 text-white' : 'text-[var(--color-brand-text-muted)]'}`} />
              </div>
            </button>

            {open === svc._id && (
              <div className="border-t border-[var(--color-brand-border)] px-6 pb-6 pt-5">
                <p className="text-[var(--color-brand-text-muted)] leading-relaxed mb-6">{svc.details}</p>
                <div className="grid md:grid-cols-2 gap-8 mb-6">
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-brand-text)] uppercase tracking-widest mb-3">Engagement Process</p>
                    <ol className="space-y-2">
                      {svc.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-[var(--color-brand-text-muted)]">
                          <span className="font-mono font-bold flex-shrink-0 w-5 text-right" style={{ color: svc.color || '#1240AB' }}>{i + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-brand-text)] uppercase tracking-widest mb-3">What You Get</p>
                    <ul className="space-y-2">
                      {svc.outcomes.map((outcome, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-brand-text-muted)]">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: svc.color || '#1240AB' }} />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <a href="/contact" className="btn-primary inline-flex text-sm py-2.5 px-5">
                  Request This Service <ArrowRight size={14} />
                </a>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
