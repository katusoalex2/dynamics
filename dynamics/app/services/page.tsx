import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CTABand from '../components/CTABand';
import ScrollReveal from '../components/ScrollReveal';
import ServicesClient from './ServicesClient';
import dbConnect from '../../lib/db';
import Service from '../../lib/models/Service';

export const metadata: Metadata = {
  title: 'Luna Dynamics | Services Portfolio',
  description: 'Drone delivery, infrastructure inspection, microgrid deployment, prototyping, and R&D consulting services.',
};

export const revalidate = 60; // Revalidate every 60 seconds

export default async function ServicesPage() {
  let services: any[] = [];
  try {
    await dbConnect();
    const servicesData = await Service.find({ isActive: true }).sort({ order: 1, createdAt: -1 }).lean();
    
    // Serialize ObjectId to string for client component
    services = servicesData.map(s => ({
      ...s,
      _id: s._id.toString(),
    }));
  } catch (error) {
    console.error("Failed to load services:", error);
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-32 pb-0">
        <section className="container-custom mb-16">
          <ScrollReveal type="up" className="max-w-3xl">

            <h1 className="text-h1 mb-6">What We <span className="text-gradient-blue">Deliver</span></h1>
            <p className="text-xl text-[var(--color-brand-text-muted)] leading-relaxed">
              From turnkey drone delivery networks to deep-tech R&D consulting — expand each service to see
              our engagement process, timelines, and exactly what you receive.
            </p>
          </ScrollReveal>
        </section>

        <section className="container-custom pb-24">
          <ServicesClient services={JSON.parse(JSON.stringify(services))} />
        </section>

        <CTABand />
      </main>
      <Footer />
    </>
  );
}
