'use client';
import { useState } from 'react';
import { CheckCircle } from 'lucide-react';

const STAGES = [
  {
    n: '01', title: 'Product Design',
    body: 'We begin with industrial design and DFM (Design for Manufacturability) optimisation — ensuring every dimension, material choice and tolerance is set up for cost-effective production from day one.',
    deliverables: ['CAD models & GD&T drawings', 'Material selection report', 'BOM (Bill of Materials)', 'DFM analysis report'],
    duration: '2–6 weeks',
  },
  {
    n: '02', title: 'Rapid Prototyping',
    body: 'Using metal 3D printing (SLM/DMLS), polymer FDM/SLA, and multi-axis CNC machining, we produce functional prototypes for fit, form, and function testing in days — not months.',
    deliverables: ['Functional prototype(s)', 'Dimensional inspection report', 'Fit & assembly verification', 'Design iteration notes'],
    duration: '48 hr – 2 weeks',
  },
  {
    n: '03', title: 'Testing & Validation',
    body: 'Every component goes through rigorous testing including structural load analysis, environmental simulation (vibration, thermal, IP rating), and electrical validation before production approval.',
    deliverables: ['Test protocol & results', 'Failure mode analysis', 'Regulatory compliance review', 'Production approval sign-off'],
    duration: '1–4 weeks',
  },
  {
    n: '04', title: 'Manufacturing',
    body: 'ISO 9001 certified low to mid-volume production runs with in-line quality control, automated PCB assembly, and supply chain localisation to reduce lead times and cost.',
    deliverables: ['Production units', 'CoC (Certificate of Conformance)', 'Quality inspection report', 'Packaging & logistics'],
    duration: 'Ongoing',
  },
];

const CAPABILITIES = [
  { front: 'CNC Machining', back: 'Sub-micron tolerances, 5-axis multi-part', color: '#1240AB' },
  { front: 'Metal 3D Printing', back: 'SLM/DMLS in Ti, SS, Al alloys', color: '#7C3AED' },
  { front: 'PCB Assembly', back: 'SMT automated line, IPC Class 3', color: '#059669' },
  { front: 'Composites', back: 'Carbon fibre layup and autoclave curing', color: '#DC2626' },
  { front: 'Injection Moulding', back: 'Aluminium tooling for short runs', color: '#D97706' },
  { front: 'Sheet Metal', back: 'Laser cutting, bending, welding', color: '#0891B2' },
];

export default function EngineeringClient() {
  const [activeStage, setActiveStage] = useState('01');
  const [flipped, setFlipped] = useState<string | null>(null);
  const stage = STAGES.find(s => s.n === activeStage)!;

  return (
    <div>
      {/* Pipeline stepper */}
      <div className="mb-12">
        <div className="flex flex-col sm:flex-row gap-0">
          {STAGES.map((s, i) => (
            <button key={s.n} onClick={() => setActiveStage(s.n)}
              className={`flex-1 relative p-5 text-left transition-all duration-300 border-b-2 ${
                activeStage === s.n
                  ? 'border-[var(--color-brand-blue)] bg-[var(--color-brand-blue-pale)]'
                  : 'border-[var(--color-brand-border)] bg-white hover:bg-[var(--color-brand-surface-inset)]'
              } ${i > 0 ? 'sm:border-l sm:border-l-[var(--color-brand-border)]' : ''}`}>
              <span className={`font-mono text-sm font-bold block mb-1 ${activeStage === s.n ? 'text-[var(--color-brand-blue)]' : 'text-[var(--color-brand-text-muted)]'}`}>{s.n}</span>
              <span className={`font-semibold text-sm ${activeStage === s.n ? 'text-[var(--color-brand-text)]' : 'text-[var(--color-brand-text-muted)]'}`}>{s.title}</span>
            </button>
          ))}
        </div>

        <div className="border border-t-0 border-[var(--color-brand-border)] rounded-b-2xl p-8 bg-white">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-3xl font-bold text-[var(--color-brand-blue)]">{stage.n}</span>
                <h3 className="text-xl font-bold text-[var(--color-brand-text)]">{stage.title}</h3>
              </div>
              <p className="text-[var(--color-brand-text-muted)] leading-relaxed mb-4">{stage.body}</p>
              <span className="text-xs font-mono text-[var(--color-brand-text-light)] uppercase tracking-widest">Duration: {stage.duration}</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-[var(--color-brand-text)] uppercase tracking-widest mb-3">Deliverables</p>
              <ul className="space-y-2">
                {stage.deliverables.map(d => (
                  <li key={d} className="flex items-center gap-3 text-sm text-[var(--color-brand-text-muted)]">
                    <CheckCircle size={15} className="text-[var(--color-brand-blue)] flex-shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Flip capability cards */}
      <div className="mb-4">

        <h2 className="text-h2 text-[var(--color-brand-text)] mb-2">Our Processes</h2>
        <p className="text-[var(--color-brand-text-muted)] mb-8">Hover each card to reveal technical specs.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {CAPABILITIES.map(cap => (
          <div key={cap.front}
            className="relative h-36 cursor-pointer"
            style={{ perspective: '1000px' }}
            onMouseEnter={() => setFlipped(cap.front)}
            onMouseLeave={() => setFlipped(null)}>
            <div className="absolute inset-0 transition-transform duration-500" style={{ transformStyle: 'preserve-3d', transform: flipped === cap.front ? 'rotateY(180deg)' : 'rotateY(0)' }}>
              {/* Front */}
              <div className="absolute inset-0 rounded-2xl border border-[var(--color-brand-border)] bg-white flex items-center justify-center p-4" style={{ backfaceVisibility: 'hidden' }}>
                <div className="w-2 h-2 rounded-full mr-3 flex-shrink-0" style={{ background: cap.color }} />
                <span className="font-semibold text-[var(--color-brand-text)]">{cap.front}</span>
              </div>
              {/* Back */}
              <div className="absolute inset-0 rounded-2xl flex items-center justify-center p-4 text-white text-sm text-center font-medium" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', background: cap.color }}>
                {cap.back}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
