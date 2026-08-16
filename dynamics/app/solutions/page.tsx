import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CTABand from '../components/CTABand';
import ScrollReveal from '../components/ScrollReveal';
import SolutionsHubClient from './SolutionsHubClient';
import StatCounter from '../components/StatCounter';

export const metadata: Metadata = {
  title: 'Luna Dynamics | Our Solutions',
  description: 'Explore Luna Dynamics capabilities across Aerospace, Energy, Engineering, and Research & Innovation.',
};

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* Hero */}
        <section className="pt-32 pb-16 container-custom">
          <ScrollReveal type="up" className="max-w-3xl">

            <h1 className="text-h1 mb-6">
              Engineering Africa&apos;s{' '}
              <span className="text-gradient-blue">Next Generation</span>
            </h1>
            <p className="text-xl text-[var(--color-brand-text-muted)] leading-relaxed">
              We design, engineer, and manufacture technology that solves complex challenges across
              four key sectors. Select a domain below to explore our capabilities.
            </p>
          </ScrollReveal>
        </section>

        {/* Interactive hub */}
        <section className="pb-24 container-custom">
          <SolutionsHubClient />
        </section>

        {/* Stats band */}
        <section className="py-20 bg-white border-y border-[var(--color-brand-border)]">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              <StatCounter end={4} label="Solution Domains" />
              <StatCounter end={2} label="Projects Delivered" />
              <StatCounter end={1} label="University Partner" />
              <StatCounter end={1} label="Country Served" />
            </div>
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
    </>
  );
}
