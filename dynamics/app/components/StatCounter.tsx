'use client';
import { useEffect, useRef, useState } from 'react';

interface Props {
  end?: number;
  textValue?: string;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label: string;
  color?: string;
}

export default function StatCounter({ end, textValue, suffix = '', prefix = '', duration = 1800, label, color = 'var(--color-brand-blue)' }: Props) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - startTime) / duration, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            if (end !== undefined) {
              setCount(Math.round(ease * end));
            }
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-display font-bold" style={{ color }}>
        {prefix}{textValue !== undefined ? textValue : count.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-sm text-[var(--color-brand-text-muted)] font-medium">{label}</div>
    </div>
  );
}
