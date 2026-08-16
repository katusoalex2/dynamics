'use client';
import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';

const DOMAINS = [
  {
    id: 'materials', label: 'Materials Science',
    emoji: '🧪', color: '#1240AB',
    desc: 'Research into advanced composite materials, lightweight alloys, and coatings optimised for UAV airframes and energy storage housings operating in high-heat African environments.',
    projects: ['High-temperature polymer composites for UAV skins', 'Corrosion-resistant coatings for coastal deployments', 'Lightweight structural foam cores'],
    partners: ['...'],
  },
  {
    id: 'ai', label: 'Edge AI & Vision',
    emoji: '🤖', color: '#7C3AED',
    desc: 'Developing on-device machine learning models for real-time obstacle detection, target tracking, anomaly identification in aerial inspection, and autonomous navigation in GPS-denied environments.',
    projects: ['Sub-watt neural inference on custom ASICs', 'Real-time pipeline crack detection model', 'GPS-denied indoor navigation using optical flow'],
    partners: ['...'],
  },
  {
    id: 'propulsion', label: 'Alternative Propulsion',
    emoji: '⚡', color: '#059669',
    desc: 'Investigating hydrogen fuel cell, hybrid-electric, and novel battery chemistries as drop-in replacements for conventional LiPo packs — targeting 3× endurance improvements for long-range UAVs.',
    projects: ['Hydrogen fuel cell integration for fixed-wing UAV', 'Solid-state battery feasibility study', 'High-altitude thin-air motor efficiency'],
    partners: ['...'],
  },
  {
    id: 'transfer', label: 'Technology Transfer',
    emoji: '🎓', color: '#DC2626',
    desc: 'Structured programs to commercialise university research into market-ready products  combining academias IP with Luna Dynamics engineering and manufacturing capabilities.',
    projects: ['UAV swarm coordination algorithm commercialisation', 'Biogas SCADA system from university prototype', 'Rural telemedicine drone pilot'],
    partners: ['...'],
  },
];

export default function ResearchClient() {
  const [open, setOpen] = useState<string | null>('materials');

  return (
    <div>
      <div className="space-y-3">
        {DOMAINS.map(domain => (
          <div key={domain.id}
            className={`rounded-2xl border overflow-hidden transition-all duration-300 ${open === domain.id ? 'border-[var(--color-brand-blue)] shadow-md' : 'border-[var(--color-brand-border)] bg-white'
              }`}>
            <button className="w-full flex items-center gap-4 p-6 text-left" onClick={() => setOpen(open === domain.id ? null : domain.id)}>
              <span className="text-2xl">{domain.emoji}</span>
              <div className="flex-1">
                <span className={`font-bold text-lg ${open === domain.id ? 'text-[var(--color-brand-text)]' : 'text-[var(--color-brand-text-muted)]'}`}>
                  {domain.label}
                </span>
              </div>
              <div className="w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300"
                style={open === domain.id ? { background: domain.color, borderColor: domain.color } : { borderColor: 'var(--color-brand-border)' }}>
                <ChevronDown size={16} className={`transition-transform duration-300 ${open === domain.id ? 'rotate-180 text-white' : 'text-[var(--color-brand-text-muted)]'}`} />
              </div>
            </button>

            {open === domain.id && (
              <div className="px-6 pb-6 border-t border-[var(--color-brand-border)]">
                <p className="text-[var(--color-brand-text-muted)] leading-relaxed mt-4 mb-6">{domain.desc}</p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-brand-text)] uppercase tracking-widest mb-3">Active Projects</p>
                    <ul className="space-y-2">
                      {domain.projects.map(p => (
                        <li key={p} className="flex items-start gap-2 text-sm text-[var(--color-brand-text-muted)]">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: domain.color }} />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-brand-text)] uppercase tracking-widest mb-3">Research Partners</p>
                    <ul className="space-y-2">
                      {domain.partners.map(partner => (
                        <li key={partner} className="flex items-center gap-2 text-sm text-[var(--color-brand-text-muted)]">
                          <ExternalLink size={13} style={{ color: domain.color }} className="flex-shrink-0" />
                          {partner}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Collaboration CTA */}
      <div className="mt-10 p-8 rounded-2xl bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-blue-light)] text-white">
        <h3 className="text-xl font-bold mb-2">Collaborate With Us</h3>
        <p className="text-white/80 text-sm mb-5 max-w-lg">
          We actively seek academic and industry partners to co-develop next-generation technologies. If you have a research idea or IP to commercialise, let's talk.
        </p>
        <a href="/contact" className="btn-white inline-flex text-sm py-2.5 px-5">Start a Conversation</a>
      </div>
    </div>
  );
}
