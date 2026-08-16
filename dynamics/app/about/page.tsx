import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTABand from "../components/CTABand";
import ScrollReveal from "../components/ScrollReveal";
import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24">
        {/* Page Header */}
        <section className="container-custom mb-24">
          <ScrollReveal type="up" className="max-w-4xl">
            <h1 className="text-h1 mb-6">About Luna Dynamics</h1>
            <p className="text-xl text-[var(--color-brand-text-muted)] leading-relaxed">
              We are an African engineering, manufacturing, and technology company born from the belief that the continent's hardest challenges require locally engineered, globally competitive solutions.
            </p>
          </ScrollReveal>
        </section>

        {/* Story Section */}
        <section className="container-custom mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal type="fade">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-[var(--color-brand-blue)]/20 to-[var(--color-brand-surface)] border border-[var(--color-brand-border)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-bg)] to-transparent"></div>
                {/* Placeholder for real team/facility image */}
                <div className="absolute inset-0 flex items-center justify-center p-12">
                   <div className="relative w-full h-full max-w-sm max-h-48 drop-shadow-2xl hover:scale-105 transition-transform duration-700">
                      <Image 
                        src="/logos/LUNA_DYNAMICS_LOGO.png" 
                        alt="Luna Dynamics Logo"
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-contain"
                      />
                   </div>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal type="up" delay={200}>
              <h2 className="text-h2 mb-6">Our Story</h2>
              <div className="space-y-6 text-[var(--color-brand-text-muted)]">
                <p>
                  Luna Dynamics was founded to bridge the gap between theoretical research and scalable industrial application in Africa. We saw a continent rich in talent and resources, yet overly reliant on imported technology that often failed to meet local realities.
                </p>
                <p>
                  We are engineers, researchers, and builders. From advanced UAVs for logistics to resilient microgrids for rural electrification, our focus is on creating physical infrastructure and technologies that empower communities and drive economic growth.
                </p>
                <p>
                  Today, we operate across four core pillars—Aerospace, Energy, Manufacturing, and Research—working seamlessly together to design, prototype, and scale the future of African engineering.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-[var(--color-brand-surface)] py-24 mb-32 border-y border-[var(--color-brand-border)]">
          <div className="container-custom">
            <ScrollReveal type="up" className="text-center mb-16">
              <h2 className="text-h2 mb-4">Core Principles</h2>
              <p className="text-[var(--color-brand-text-muted)] max-w-2xl mx-auto">
                The engineering philosophy that guides every project we undertake.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "First Principles Thinking", desc: "We break complex problems down to their fundamental truths and build up from there, avoiding assumptions and conventional wisdom." },
                { title: "Resilient Design", desc: "Our solutions must survive and thrive in challenging environments. We engineer for maximum reliability and minimal maintenance." },
                { title: "Scalable Impact", desc: "We don't build prototypes that stay in the lab. We design for manufacturability and scalable deployment across the continent." }
              ].map((val, i) => (
                <ScrollReveal key={i} type="up" delay={i * 100}>
                  <div className="card-base p-8 h-full bg-[var(--color-brand-bg)] border-[var(--color-brand-border)] hover:border-[var(--color-brand-blue)] transition-colors group">
                     <div className="w-12 h-12 rounded-lg bg-[var(--color-brand-surface-inset)] flex items-center justify-center mb-6 font-mono text-[var(--color-brand-blue)] text-xl group-hover:scale-110 transition-transform">0{i+1}</div>
                     <h3 className="text-xl font-bold mb-4">{val.title}</h3>
                     <p className="text-[var(--color-brand-text-muted)] text-sm">{val.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <CTABand />
      </main>
      
      <Footer />
    </>
  );
}
