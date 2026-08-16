'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';



const STEPS = [
  { n: '01', title: 'Mission Planning', body: 'Define waypoints, payload and delivery windows via our cloud dashboard. The system auto-generates a flight plan with live weather and airspace checks built in.' },
  { n: '02', title: 'Pre-flight & Launch', body: 'Automated diagnostics verify all systems in under 60 seconds. The UAV takes off autonomously from a designated launch pad — zero manual piloting required.' },
  { n: '03', title: 'Autonomous Flight', body: 'Redundant navigation (GPS + cellular + IMU) keeps the drone on-course. Live telemetry streams to the operator dashboard throughout the mission.' },
  { n: '04', title: 'Delivery & Return', body: 'Payload is precisely released at the target coordinates. The drone then returns automatically to base, logs mission data, and enters standby for the next run.' },
];

export default function AerospaceClient() {
  const [openStep, setOpenStep] = useState<string | null>('01');

  return (
    <div>
      {/* How it works */}
      <div className="mb-4">

        <h2 className="text-h2 text-[var(--color-brand-text)] mb-6">Autonomous Delivery Flow</h2>
      </div>
      <div className="space-y-3">
        {STEPS.map(step => (
          <div key={step.n}
            className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
              openStep === step.n ? 'border-[var(--color-brand-blue)] shadow-md bg-[var(--color-brand-blue-pale)]' : 'border-[var(--color-brand-border)] bg-white'
            }`}>
            <button className="w-full flex items-center gap-5 p-5 text-left" onClick={() => setOpenStep(openStep === step.n ? null : step.n)}>
              <span className="font-mono text-2xl font-bold text-[var(--color-brand-blue)] w-10 flex-shrink-0">{step.n}</span>
              <span className="font-semibold text-[var(--color-brand-text)] flex-1">{step.title}</span>
              <ChevronDown size={20} className={`text-[var(--color-brand-text-muted)] transition-transform duration-300 ${openStep === step.n ? 'rotate-180' : ''}`} />
            </button>
            {openStep === step.n && (
              <div className="px-5 pb-5 ml-[60px] text-[var(--color-brand-text-muted)] text-sm leading-relaxed">{step.body}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
