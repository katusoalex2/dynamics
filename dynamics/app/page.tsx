"use client";

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CTABand from "./components/CTABand";
import ScrollReveal from "./components/ScrollReveal";
import Link from "next/link";
import { ArrowRight, Plane, Zap, Settings2, FlaskConical } from "lucide-react";

const HERO_SLIDES = [
  {
    eyebrow: "Aerospace & Autonomous Systems",
    subtext:
      "Drones, autonomous logistics, and intelligent aerial solutions pushing the boundaries of what's possible.",
    bgClass: "bg-hero-aero",
    accent: "#2A5AE8",
  },
  {
    eyebrow: "Energy & Sustainability",
    subtext:
      "Sustainable power infrastructure and smart grids designed for resilience and universal access.",
    bgClass: "bg-hero-energy",
    accent: "#10B981",
  },
  {
    eyebrow: "Engineering & Manufacturing",
    subtext:
      "Advanced prototyping, precision machining, and scalable production for industrial growth.",
    bgClass: "bg-hero-mfg",
    accent: "#8B5CF6",
  },
  {
    eyebrow: "Research & Innovation",
    subtext:
      "Pioneering R&D and emerging technologies shaping the future of African engineering.",
    bgClass: "bg-hero-rnd",
    accent: "#F59E0B",
  },
];



export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevSlide(currentSlide);
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [currentSlide]);

  const goToSlide = (index: number) => {
    setPrevSlide(currentSlide);
    setCurrentSlide(index);
  };

  return (
    <>
      {/* ════════════════════════════════════════════
          HERO — full-screen with embedded nav overlay
      ════════════════════════════════════════════ */}
      <section className="relative h-screen w-full overflow-hidden flex flex-col">
        {/* Background image panels (crossfade) */}
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={index}
            className={`hero-panel ${slide.bgClass} ${
              index === currentSlide ? "active" : ""
            }`}
          />
        ))}

        {/* Gradient overlay for readability */}
        <div className="hero-overlay" />

        {/* ── Navbar embedded inside hero (absolute overlay) ── */}
        <Navbar heroMode={true} />

        {/* ── Hero content ── */}
        <div className="relative z-10 flex-grow flex flex-col justify-center pt-32 pb-20 md:pb-28">
          <div className="container-custom w-full">


            {/* Main headline */}
            <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4 max-w-3xl drop-shadow-lg leading-tight">
              Engineering Africa&apos;s{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-white">
                Next Generation
              </span>{" "}
              of Solutions
            </h1>

            {/* Rotating subtext */}
            <div className="h-12 mb-8">
              <p className="text-base md:text-lg text-white/85 max-w-xl leading-relaxed transition-all duration-700">
                {HERO_SLIDES[currentSlide].subtext}
              </p>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 mb-14 w-full sm:w-auto max-w-sm sm:max-w-none">
              <Link
                href="#vision"
                className="btn-white text-xs xs:text-sm sm:text-base px-2 xs:px-4 sm:px-8 py-3.5 text-center justify-center"
              >
                Discover Our Vision
              </Link>
              <Link
                href="/solutions"
                className="btn-outline-white text-xs xs:text-sm sm:text-base px-2 xs:px-4 sm:px-8 py-3.5 text-center justify-center"
              >
                Explore Solutions
                <ArrowRight size={15} className="hidden xs:inline-block" />
              </Link>
            </div>

            {/* Slide progress indicators */}
            <div className="flex items-center gap-3">
              {HERO_SLIDES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`hero-tick ${
                    index === currentSlide ? "active" : ""
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom gradient fade to white */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#F8FAFF] to-transparent z-10 pointer-events-none" />
      </section>

      <main className="flex-grow bg-[var(--color-brand-bg)]">


        {/* ════════════════════════════════════════
            VISION STATEMENT
        ════════════════════════════════════════ */}
        <section id="vision" className="py-24 md:py-32 bg-[var(--color-brand-bg)] relative overflow-hidden">
          {/* Subtle background blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vh] bg-gradient-to-br from-[var(--color-brand-blue)]/6 via-[var(--color-brand-red)]/3 to-[var(--color-brand-blue)]/6 blur-[100px] rounded-full pointer-events-none" />

          <div className="container-custom relative z-10">
            <ScrollReveal type="up" className="max-w-5xl mx-auto text-center">


              <p className="text-3xl md:text-5xl leading-tight font-display font-semibold text-[var(--color-brand-text)] mt-4">
                We are an African engineering, manufacturing, and technology company committed to building{" "}
                <span className="text-gradient-blue">infrastructure and technologies</span>{" "}
                that elevate the continent on the global stage.
              </p>

              <div className="mt-10 grid grid-cols-2 sm:flex sm:flex-row gap-3 w-full max-w-sm mx-auto sm:max-w-none sm:justify-center items-center">
                <Link href="/about" className="btn-primary px-2 xs:px-4 sm:px-8 py-3.5 text-center justify-center text-xs xs:text-sm sm:text-base">
                  Our Story <ArrowRight size={15} className="hidden xs:inline-block" />
                </Link>
                <Link href="/partnerships" className="btn-secondary px-2 xs:px-4 sm:px-8 py-3.5 text-center justify-center text-xs xs:text-sm sm:text-base">
                  View Partnerships
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ════════════════════════════════════════
            FLOWING TIMELINE SECTIONS
        ════════════════════════════════════════ */}
        <section className="py-24 md:py-32 bg-white relative overflow-hidden">
          <div className="container-custom">
            
            <ScrollReveal type="up" className="text-center mb-20 max-w-3xl mx-auto">
              <h2 className="text-h2 text-[var(--color-brand-text)] mb-6">Our Capabilities</h2>
              <p className="text-lg text-[var(--color-brand-text-muted)]">
                A connected ecosystem of engineering disciplines working together to solve complex industrial challenges.
              </p>
            </ScrollReveal>

            <div className="timeline-container max-w-6xl mx-auto py-10 relative">
              {/* Artistic flowing sketch canvas */}
              <div className="absolute inset-0 pointer-events-none hidden lg:block opacity-20">
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path 
                    d="M 50 0 C 70 15, 30 35, 50 50 C 70 65, 30 85, 50 100" 
                    fill="none" 
                    stroke="var(--color-brand-blue)" 
                    strokeWidth="0.5" 
                    strokeDasharray="1 1"
                  />
                  <path 
                    d="M 50 0 C 65 15, 35 35, 50 50 C 65 65, 35 85, 50 100" 
                    fill="none" 
                    stroke="var(--color-brand-blue)" 
                    strokeWidth="0.2" 
                  />
                </svg>
              </div>

              {/* Aerospace */}
              <div className="relative flex flex-col lg:flex-row items-center justify-between mb-24 timeline-item group">
                <div className="timeline-node hidden lg:block" />
                
                <div className="lg:w-[45%] mb-10 lg:mb-0 text-left pr-0 lg:pr-12">
                  <ScrollReveal type="fade" className="transition-all duration-700 delay-100 transform group-hover:-translate-y-2">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-900/20"><Plane size={24} strokeWidth={1.8} /></div>
                    <h3 className="text-3xl font-display font-bold text-[var(--color-brand-text)] mb-4">Aerospace & Autonomous Systems</h3>
                    <p className="text-[var(--color-brand-text-muted)] mb-6 leading-relaxed">
                      Developing advanced UAVs and autonomous logistics networks to connect remote regions, monitor critical infrastructure, and revolutionize delivery capabilities across Africa.
                    </p>
                    <Link href="/solutions/aerospace" className="inline-flex items-center gap-2 text-[var(--color-brand-blue)] font-semibold hover:gap-3 transition-all">
                      Explore Aerospace <ArrowRight size={18} />
                    </Link>
                  </ScrollReveal>
                </div>

                <div className="lg:w-[45%] w-full">
                  <ScrollReveal type="up" delay={200} className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-blue-900/10 transition-all duration-500">
                    <div className="absolute inset-0 pillar-img-aero group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl" />
                  </ScrollReveal>
                </div>
              </div>

              {/* Energy */}
              <div className="relative flex flex-col lg:flex-row-reverse items-center justify-between mb-24 timeline-item group">
                <div className="timeline-node hidden lg:block" />
                
                <div className="lg:w-[45%] mb-10 lg:mb-0 text-left pl-0 lg:pl-12">
                  <ScrollReveal type="fade" className="transition-all duration-700 delay-100 transform group-hover:-translate-y-2">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white mb-6 shadow-lg shadow-emerald-900/20"><Zap size={24} strokeWidth={1.8} /></div>
                    <h3 className="text-3xl font-display font-bold text-[var(--color-brand-text)] mb-4">Energy & Sustainability</h3>
                    <p className="text-[var(--color-brand-text-muted)] mb-6 leading-relaxed">
                      Engineering resilient microgrids, advanced battery storage systems, and sustainable power solutions tailored for high reliability in demanding environments.
                    </p>
                    <Link href="/solutions/energy" className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:gap-3 transition-all">
                      Explore Energy <ArrowRight size={18} />
                    </Link>
                  </ScrollReveal>
                </div>

                <div className="lg:w-[45%] w-full">
                  <ScrollReveal type="up" delay={200} className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-emerald-900/10 transition-all duration-500">
                    <div className="absolute inset-0 pillar-img-energy group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl" />
                  </ScrollReveal>
                </div>
              </div>

              {/* Manufacturing */}
              <div className="relative flex flex-col lg:flex-row items-center justify-between mb-24 timeline-item group">
                <div className="timeline-node hidden lg:block" />
                
                <div className="lg:w-[45%] mb-10 lg:mb-0 text-left pr-0 lg:pr-12">
                  <ScrollReveal type="fade" className="transition-all duration-700 delay-100 transform group-hover:-translate-y-2">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-500 to-blue-700 flex items-center justify-center text-white mb-6 shadow-lg shadow-slate-900/20"><Settings2 size={24} strokeWidth={1.8} /></div>
                    <h3 className="text-3xl font-display font-bold text-[var(--color-brand-text)] mb-4">Engineering & Manufacturing</h3>
                    <p className="text-[var(--color-brand-text-muted)] mb-6 leading-relaxed">
                      Leveraging precision machining, additive manufacturing, and rigorous industrial design to transition complex hardware concepts into scalable, market-ready products.
                    </p>
                    <Link href="/solutions/engineering" className="inline-flex items-center gap-2 text-slate-700 font-semibold hover:gap-3 transition-all">
                      Explore Manufacturing <ArrowRight size={18} />
                    </Link>
                  </ScrollReveal>
                </div>

                <div className="lg:w-[45%] w-full">
                  <ScrollReveal type="up" delay={200} className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-slate-900/10 transition-all duration-500">
                    <div className="absolute inset-0 pillar-img-mfg group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl" />
                  </ScrollReveal>
                </div>
              </div>

              {/* Research */}
              <div className="relative flex flex-col lg:flex-row-reverse items-center justify-between timeline-item group">
                <div className="timeline-node hidden lg:block" />
                
                <div className="lg:w-[45%] mb-10 lg:mb-0 text-left pl-0 lg:pl-12">
                  <ScrollReveal type="fade" className="transition-all duration-700 delay-100 transform group-hover:-translate-y-2">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-blue-700 flex items-center justify-center text-white mb-6 shadow-lg shadow-violet-900/20"><FlaskConical size={24} strokeWidth={1.8} /></div>
                    <h3 className="text-3xl font-display font-bold text-[var(--color-brand-text)] mb-4">Research & Innovation</h3>
                    <p className="text-[var(--color-brand-text-muted)] mb-6 leading-relaxed">
                      Collaborating with top academic institutions and industry leaders to pioneer R&D initiatives that solve localized challenges with globally competitive technologies.
                    </p>
                    <Link href="/solutions/research" className="inline-flex items-center gap-2 text-violet-600 font-semibold hover:gap-3 transition-all">
                      Explore Research <ArrowRight size={18} />
                    </Link>
                  </ScrollReveal>
                </div>

                <div className="lg:w-[45%] w-full">
                  <ScrollReveal type="up" delay={200} className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-violet-900/10 transition-all duration-500">
                    <div className="absolute inset-0 pillar-img-rnd group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl" />
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <CTABand />
      </main>

      <Footer />
    </>
  );
}
