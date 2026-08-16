'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';

const SECTORS = [
  {
    id: 'aerospace', label: 'Aerospace', tag: 'Logistics & Mobility',
    color: '#1240AB', image: '/solutions/drone2.png', href: '/solutions/aerospace',
    headline: 'Autonomous Systems for the African Sky',
    description: 'Advanced UAV platforms and autonomous logistics networks delivering where roads cannot reach.',
    services: [
      { name: 'Drones', desc: 'Multi-rotor and fixed-wing UAVs engineered for payload and endurance' },
      { name: 'Autonomous Systems', desc: 'AI-powered flight control and mission management software' },
      { name: 'Delivery Solutions', desc: 'Last-mile logistics for medical and commercial cargo' },
    ],
    stats: [{ v: 150, s: 'km', l: 'Max Range' }, { v: 50, s: 'kg', l: 'Max Payload' }, { v: 99, s: '%', l: 'Uptime SLA' }],
  },
  {
    id: 'energy', label: 'Energy', tag: 'Energy & Sustainability',
    color: '#059669', image: '/solutions/energy.png', href: '/solutions/energy',
    headline: 'Resilient Power for Demanding Environments',
    description: 'Smart microgrids, battery storage and hybrid renewable solutions engineered for reliability.',
    services: [
      { name: 'Wind Energy', desc: 'Small and medium wind turbine systems for off-grid applications' },
      { name: 'Rural Energy Systems', desc: 'Containerized microgrids for remote community electrification' },
      { name: 'Infrastructure Solutions', desc: 'Industrial power backup and smart load management' },
    ],
    stats: [{ v: 10, s: 'ms', l: 'Grid Switchover' }, { v: 99, s: '%', l: 'Uptime' }, { v: 5, s: 'MWh', l: 'Max Storage' }],
  },
  {
    id: 'engineering', label: 'Engineering', tag: 'Engineering & Manufacturing',
    color: '#7C3AED', image: '/solutions/manufacturing.png', href: '/solutions/engineering',
    headline: 'From Concept to Scalable Production',
    description: 'Precision machining, additive manufacturing and end-to-end hardware development.',
    services: [
      { name: 'Product Design', desc: 'Industrial design and DFM-optimised engineering' },
      { name: 'Prototyping', desc: 'Rapid iteration with metal 3D printing and CNC machining' },
      { name: 'Manufacturing', desc: 'Low to mid-volume production with ISO 9001 quality systems' },
    ],
    stats: [{ v: 48, s: 'hr', l: 'Prototype Turnaround' }, { v: 500, s: '+', l: 'Parts Produced' }, { v: 9001, s: '', l: 'ISO Certified' }],
  },
  {
    id: 'research', label: 'Research', tag: 'Research & Innovation',
    color: '#DC2626', image: '/solutions/innovation.png', href: '/solutions/research',
    headline: 'Pioneering Deep Tech for Africa',
    description: 'Applied R&D in materials science, edge AI and alternative propulsion with top-tier university partners.',
    services: [
      { name: 'R&D Projects', desc: 'Applied research in aerodynamics, materials and control systems' },
      { name: 'University Collaborations', desc: 'Joint research programs with leading institutions' },
      { name: 'Emerging Technologies', desc: 'Edge AI, alternative propulsion and advanced sensing' },
    ],
    stats: [{ v: 12, s: '+', l: 'Active Projects' }, { v: 7, s: '', l: 'University Partners' }, { v: 4, s: '', l: 'Patents Filed' }],
  },
];

export default function SolutionsHubClient() {
  const [activeId, setActiveId] = useState('aerospace');
  const active = SECTORS.find(s => s.id === activeId)!;

  return (
    <div>
      {/* Tab bar */}
      <div className="flex gap-2 flex-wrap mb-10">
        {SECTORS.map(s => (
          <button
            key={s.id}
            onClick={() => setActiveId(s.id)}
            className={`px-5 py-2.5  text-sm font-semibold transition-all duration-300 border ${
              activeId === s.id
                ? 'text-white border-transparent'
                : 'bg-white border-[var(--color-brand-border)] text-[var(--color-brand-text-muted)] hover:border-[var(--color-brand-blue)] hover:text-[var(--color-brand-blue)]'
            }`}
            style={activeId === s.id ? { background: active.color, boxShadow: `0 4px 20px ${active.color}40` } : {}}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Panel */}
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>

          <h2 className="text-h2 mb-4 text-[var(--color-brand-text)]">{active.headline}</h2>
          <p className="text-[var(--color-brand-text-muted)] text-lg mb-8 leading-relaxed">{active.description}</p>

          <div className="space-y-3 mb-8">
            {active.services.map(svc => (
              <div key={svc.name} className="flex gap-4 items-start p-4 rounded-xl border border-[var(--color-brand-border)] bg-white hover:border-[var(--color-brand-blue)] hover:shadow-sm transition-all">
                <ChevronRight className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: active.color }} />
                <div>
                  <p className="font-semibold text-[var(--color-brand-text)] text-sm">{svc.name}</p>
                  <p className="text-xs text-[var(--color-brand-text-muted)] mt-0.5">{svc.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {active.stats.map(stat => (
              <div key={stat.l} className="text-center p-3 rounded-xl bg-[var(--color-brand-surface-inset)]">
                <div className="text-2xl font-bold font-display" style={{ color: active.color }}>{stat.v}{stat.s}</div>
                <div className="text-xs text-[var(--color-brand-text-muted)] mt-1">{stat.l}</div>
              </div>
            ))}
          </div>

          <Link href={active.href} className="btn-primary inline-flex">
            Explore {active.label} <ArrowRight size={16} />
          </Link>
        </div>

        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
          <Image src={active.image} alt={active.headline} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-all duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5">
            <span className="px-4 py-2  text-white text-sm font-semibold backdrop-blur-md border border-white/20" style={{ background: `${active.color}CC` }}>
              {active.tag}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
