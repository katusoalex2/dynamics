import { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CTABand from '../../components/CTABand';
import ScrollReveal from '../../components/ScrollReveal';
import StatCounter from '../../components/StatCounter';
import EnergyClient from './EnergyClient';

export const metadata: Metadata = {
  title: 'Luna Dynamics | Energy & Sustainability',
  description: 'Smart microgrids, battery storage and hybrid renewable energy solutions for Africa.',
};

export default function EnergyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <section className="pt-32 pb-0 relative overflow-hidden">
          <div className="container-custom pb-16">
            <ScrollReveal type="up" className="max-w-3xl">

              <h1 className="text-h1 mb-6">Energy &amp; <span className="text-gradient-blue">Sustainability</span></h1>
              <p className="text-xl text-[var(--color-brand-text-muted)] leading-relaxed">
                Engineering resilient microgrids, advanced battery storage systems, and sustainable power
                solutions tailored for high reliability in demanding African environments.
              </p>
            </ScrollReveal>
          </div>
          <div className="container-custom">
            <ScrollReveal type="fade">
              <div className="relative w-full min-h-[250px] aspect-[16/9] md:aspect-[21/9] lg:aspect-[3/1] max-h-[500px] overflow-hidden rounded-3xl border border-[var(--color-brand-border)] shadow-2xl mb-16">
                <Image src="/solutions/energy.png" alt="Luna Dynamics energy systems" fill sizes="(max-width: 1200px) 100vw, 1200px" className="object-cover object-center" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-20 container-custom">
          <ScrollReveal type="up">

            <h2 className="text-h2 mb-3 text-[var(--color-brand-text)]">Choose Your Solution</h2>
            <p className="text-[var(--color-brand-text-muted)] mb-10 max-w-2xl">
              Select an energy system type to explore specifications, deployment models, and capabilities.
            </p>
          </ScrollReveal>
          <EnergyClient />
        </section>

        <section className="py-20 bg-white border-y border-[var(--color-brand-border)]">
          <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-10">
            <StatCounter end={99} suffix="%" label="Guaranteed Uptime" />
            <StatCounter end={10} suffix="ms" label="Grid Switchover" />
            <StatCounter end={1} suffix=" MWh" label="Max Storage Capacity" />
            <StatCounter end={2} label="Sites Deployed" />
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
    </>
  );
}
