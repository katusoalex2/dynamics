import { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CTABand from '../../components/CTABand';
import ScrollReveal from '../../components/ScrollReveal';
import StatCounter from '../../components/StatCounter';
import AerospaceClient from './AerospaceClient';

export const metadata: Metadata = {
  title: 'Luna Dynamics | Aerospace & Autonomous Systems',
  description: 'Advanced UAVs and autonomous logistics networks connecting remote regions across Africa.',
};

export default function AerospacePage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* Hero */}
        <section className="pt-32 pb-0 relative overflow-hidden">
          <div className="container-custom pb-16">
            <ScrollReveal type="up" className="max-w-3xl">

              <h1 className="text-h1 mb-6">Aerospace &amp; <span className="text-gradient-blue">Autonomous Systems</span></h1>
              <p className="text-xl text-[var(--color-brand-text-muted)] leading-relaxed">
                Developing advanced UAVs and autonomous logistics networks to connect remote regions,
                monitor critical infrastructure, and revolutionize delivery capabilities across Africa.
              </p>
            </ScrollReveal>
          </div>

          <div className="container-custom">
            <ScrollReveal type="fade">
              <div className="relative w-full min-h-[250px] aspect-[16/9] md:aspect-[21/9] lg:aspect-[3/1] max-h-[500px] overflow-hidden rounded-3xl border border-[var(--color-brand-border)] shadow-2xl mb-16">
                <Image src="/solutions/drone2.png" alt="Luna Dynamics UAV in flight" fill sizes="(max-width: 1200px) 100vw, 1200px" className="object-cover object-center" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Interactive product section */}
        <section className="py-20 container-custom">
          <ScrollReveal type="up">
            <h2 className="text-h2 mb-3 text-[var(--color-brand-text)]">Our UAV Fleet</h2>
            <p className="text-[var(--color-brand-text-muted)] mb-10 max-w-2xl">
              Each platform is purpose-built for specific mission profiles select a model to explore specifications and capabilities.
            </p>
          </ScrollReveal>
          <AerospaceClient />
        </section>

        {/* Stats */}
        <section className="py-20 bg-white border-y border-[var(--color-brand-border)]">
          <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-10">
            <StatCounter textValue="..." label="Max Flight Range" />
            <StatCounter textValue="..." label="Max Payload" />
            <StatCounter end={99} suffix="%" label="Mission Success Rate" />
            <StatCounter textValue="24/7" label="Remote Monitoring" />
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
    </>
  );
}
