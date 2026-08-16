import { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CTABand from '../../components/CTABand';
import ScrollReveal from '../../components/ScrollReveal';
import StatCounter from '../../components/StatCounter';
import EngineeringClient from './EngineeringClient';

export const metadata: Metadata = {
  title: 'Luna Dynamics | Engineering & Manufacturing',
  description: 'Precision engineering, rapid prototyping, and scalable manufacturing services.',
};

export default function EngineeringPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <section className="pt-32 pb-0 relative overflow-hidden">
          <div className="container-custom pb-16">
            <ScrollReveal type="up" className="max-w-3xl">

              <h1 className="text-h1 mb-6">Engineering &amp; <span className="text-gradient-blue">Manufacturing</span></h1>
              <p className="text-xl text-[var(--color-brand-text-muted)] leading-relaxed">
                Leveraging precision machining, additive manufacturing, and rigorous industrial design to
                transition complex hardware concepts into scalable, market-ready products.
              </p>
            </ScrollReveal>
          </div>
          <div className="container-custom">
            <ScrollReveal type="fade">
              <div className="relative w-full min-h-[250px] aspect-[16/9] md:aspect-[21/9] lg:aspect-[3/1] max-h-[500px] overflow-hidden rounded-3xl border border-[var(--color-brand-border)] shadow-2xl mb-16">
                <Image src="/solutions/manufacturing.png" alt="Luna Dynamics manufacturing" fill sizes="(max-width: 1200px) 100vw, 1200px" className="object-cover object-center" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-20 container-custom">
          <ScrollReveal type="up">

            <h2 className="text-h2 mb-3 text-[var(--color-brand-text)]">From Concept to Scale</h2>
            <p className="text-[var(--color-brand-text-muted)] mb-10 max-w-2xl">
              Click each stage to explore what we deliver — from first sketch through to production-ready hardware.
            </p>
          </ScrollReveal>
          <EngineeringClient />
        </section>

        <section className="py-20 bg-white border-y border-[var(--color-brand-border)]">
          <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-10">
            <StatCounter end={48} suffix="hr" label="Prototype Turnaround" />
            <StatCounter textValue="..." label="Parts Produced" />
            <StatCounter end={2} label="Manufacturing Processes" />
            <StatCounter textValue="..." label="ISO Certification" />
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
    </>
  );
}
