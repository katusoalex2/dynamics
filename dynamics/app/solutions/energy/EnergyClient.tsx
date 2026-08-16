'use client';
import { useState } from 'react';
import { CheckCircle, Zap, Wind, Sun } from 'lucide-react';

const SYSTEMS = [
  {
    id: 'microgrid', icon: Zap, label: 'Microgrid',
    headline: 'Industrial Microgrid Design',
    body: 'We engineer containerized microgrid systems for remote industrial sites, mines, and communities that require reliable, independent power infrastructure.',
    specs: [
      { label: 'Capacity Range', value: '10 kW – 5 MW' },
      { label: 'Grid Switchover', value: '< 10 ms' },
      { label: 'Monitoring', value: 'Cloud-native SCADA' },
      { label: 'Deployment', value: 'Containerized' },
    ],
    caps: ['Intelligent load shedding and prioritisation', 'Remote diagnostics and OTA firmware updates', 'Integration with diesel backup generators', 'Predictive maintenance alerts', 'Multi-site fleet management dashboard'],
    color: '#1240AB',
  },
  {
    id: 'bess', icon: Zap, label: 'Battery Storage',
    headline: 'Modular BESS Systems',
    body: 'Our Battery Energy Storage Systems (BESS) use proprietary BMS firmware optimised for longevity in high-temperature, high-surge African grid environments.',
    specs: [
      { label: 'Cell Chemistry', value: 'LFP / NMC' },
      { label: 'Cycle Life', value: '6,000+ cycles' },
      { label: 'Efficiency', value: '97% round-trip' },
      { label: 'Scalability', value: 'Modular 50 kWh' },
    ],
    caps: ['Active cell balancing for lifespan extension', 'Thermal runaway prevention system', 'UPS-grade instantaneous switchover', 'Compatible with any inverter brand', 'ISO 9001 certified manufacturing'],
    color: '#059669',
  },
  {
    id: 'hybrid', icon: Wind, label: 'Solar-Wind Hybrid',
    headline: 'Hybrid Renewable Generation',
    body: 'Combining solar PV with wind turbine generation and intelligent MPPT controllers, our hybrid systems maximise renewable yield across all weather conditions.',
    specs: [
      { label: 'Solar Capacity', value: 'Up to 2 MW' },
      { label: 'Wind Range', value: '5 kW – 500 kW' },
      { label: 'MPPT Efficiency', value: '99.5%' },
      { label: 'Monitoring', value: 'Real-time API' },
    ],
    caps: ['AI-optimised MPPT for mixed weather', 'Hybrid controller with demand forecasting', 'Remote tilt adjustment for solar arrays', 'Wind resource assessment service', 'O&M training for local technicians'],
    color: '#D97706',
  },
];

const DEPLOYMENTS = [
  { label: 'Off-Grid', desc: 'Fully independent from national grid — ideal for remote communities and mines.' },
  { label: 'Grid-Tied', desc: 'Connected to the national grid with intelligent export/import management.' },
  { label: 'Hybrid', desc: 'Primary off-grid with optional grid tie-in for peak-shaving and backup.' },
];

export default function EnergyClient() {
  const [activeSystem, setActiveSystem] = useState('microgrid');
  const [activeDeployment, setActiveDeployment] = useState('Off-Grid');
  const sys = SYSTEMS.find(s => s.id === activeSystem)!;
  const Icon = sys.icon;

  return (
    <div>
      {/* System type tabs */}
      <div className="flex gap-3 flex-wrap mb-10">
        {SYSTEMS.map(s => {
          const SIcon = s.icon;
          return (
            <button key={s.id} onClick={() => setActiveSystem(s.id)}
              className={`flex items-center gap-2 px-5 py-2.5  text-sm font-semibold border transition-all duration-200 ${
                activeSystem === s.id
                  ? 'text-white border-transparent shadow-md'
                  : 'bg-white text-[var(--color-brand-text-muted)] border-[var(--color-brand-border)] hover:border-[var(--color-brand-blue)] hover:text-[var(--color-brand-blue)]'
              }`}
              style={activeSystem === s.id ? { background: s.color } : {}}>
              <SIcon size={14} />
              {s.label}
            </button>
          );
        })}
      </div>

      {/* System detail */}
      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: sys.color }}>
              <Icon size={20} />
            </div>
            <h3 className="text-2xl font-bold text-[var(--color-brand-text)]">{sys.headline}</h3>
          </div>
          <p className="text-[var(--color-brand-text-muted)] leading-relaxed mb-8">{sys.body}</p>

          <div className="grid grid-cols-2 gap-3 mb-8">
            {sys.specs.map(spec => (
              <div key={spec.label} className="p-4 rounded-xl border border-[var(--color-brand-border)] bg-white">
                <p className="text-xs text-[var(--color-brand-text-light)] mb-1">{spec.label}</p>
                <p className="font-mono font-bold text-[var(--color-brand-text)]" style={{ color: sys.color }}>{spec.value}</p>
              </div>
            ))}
          </div>

          <ul className="space-y-2">
            {sys.caps.map(cap => (
              <li key={cap} className="flex items-center gap-3 text-sm text-[var(--color-brand-text-muted)]">
                <CheckCircle size={16} style={{ color: sys.color }} className="flex-shrink-0" />
                {cap}
              </li>
            ))}
          </ul>
        </div>

        {/* Deployment toggle */}
        <div>
          <p className="text-xs font-semibold text-[var(--color-brand-text-light)] uppercase tracking-widest mb-4">Deployment Model</p>
          <div className="space-y-3">
            {DEPLOYMENTS.map(dep => (
              <button key={dep.label} onClick={() => setActiveDeployment(dep.label)}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 ${
                  activeDeployment === dep.label
                    ? 'border-[var(--color-brand-blue)] bg-[var(--color-brand-blue-pale)] shadow-sm'
                    : 'border-[var(--color-brand-border)] bg-white hover:border-[var(--color-brand-blue)]'
                }`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-[var(--color-brand-text)]">{dep.label}</span>
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    activeDeployment === dep.label ? 'border-[var(--color-brand-blue)]' : 'border-[var(--color-brand-border)]'
                  }`}>
                    {activeDeployment === dep.label && <div className="w-2 h-2 rounded-full bg-[var(--color-brand-blue)]" />}
                  </div>
                </div>
                <p className="text-sm text-[var(--color-brand-text-muted)]">{dep.desc}</p>
              </button>
            ))}
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-[var(--color-brand-surface-inset)] border border-[var(--color-brand-border)]">
            <Sun className="w-6 h-6 text-[var(--color-brand-blue)] mb-3" />
            <p className="font-semibold text-[var(--color-brand-text)] mb-2">Ready to scope your project?</p>
            <p className="text-sm text-[var(--color-brand-text-muted)] mb-4">
              Our engineers provide a free initial site assessment and feasibility report for all energy projects.
            </p>
            <a href="/contact" className="btn-primary inline-flex text-sm py-2.5 px-5">Request Assessment</a>
          </div>
        </div>
      </div>
    </div>
  );
}
