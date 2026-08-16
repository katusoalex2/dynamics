"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTABand from "../components/CTABand";
import ScrollReveal from "../components/ScrollReveal";
import { ArrowRight, MapPin, Briefcase, Rocket, Send, CheckCircle } from "lucide-react";
import { apiFetch } from "../../lib/api";

interface Career {
  _id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}

export default function CareersPage() {
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);
  const [subEmail, setSubEmail] = useState("");
  const [subDone, setSubDone] = useState(false);
  const [subLoading, setSubLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail) return;
    setSubLoading(true);
    try {
      await apiFetch("/api/newsletter/subscribe", {
        method: "POST",
        body: JSON.stringify({ email: subEmail }),
      });
    } catch {
      // best-effort
    } finally {
      setSubDone(true);
      setSubLoading(false);
    }
  };

  useEffect(() => {
    apiFetch<{ careers: Career[] }>("/api/careers")
      .then((d) => setCareers(d.careers))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <div className="relative bg-[#0A194A] min-h-[50vh] flex flex-col">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />
        <Navbar heroMode={false} />
        
        <div className="flex-grow flex flex-col justify-center items-center text-center px-4 pt-32 pb-20 relative z-10">
          <ScrollReveal type="up" className="max-w-3xl mx-auto">
            <h1 className="text-display text-white text-5xl md:text-6xl mb-6 drop-shadow-lg">
              Careers at <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-white">Luna Dynamics</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
              We are looking for exceptional engineers, makers, and problem-solvers to join our mission of engineering Africa&apos;s next generation of solutions.
            </p>
          </ScrollReveal>
        </div>
      </div>
      
      <main className="flex-grow bg-[#F8FAFF] py-24">
        <section className="container-custom max-w-4xl">
          {loading ? (
            <div className="space-y-6">
              {[1, 2].map(i => (
                <div key={i} className="bg-white rounded-3xl p-8 border border-[#E8EEF8] animate-pulse">
                  <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/4 mb-6"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : careers.length === 0 ? (
            <ScrollReveal type="up">
              <div className="bg-white rounded-3xl p-12 shadow-xl shadow-blue-900/5 border border-[var(--color-brand-border)]">
                <div className="text-center mb-10">
                  <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Rocket size={30} className="text-blue-500" />
                  </div>
                  <h2 className="text-3xl font-display font-bold text-[var(--color-brand-text)] mb-4">
                    No Open Roles Right Now
                  </h2>
                  <p className="text-[var(--color-brand-text-muted)] text-lg max-w-lg mx-auto leading-relaxed">
                    We&apos;re not actively hiring at this exact moment, but we are always on the lookout for visionary talent.
                  </p>
                </div>

                {/* Newsletter subscribe strip */}
                <div className="border-t border-[var(--color-brand-border)] pt-10">
                  <div className="max-w-md mx-auto text-center">
                    <p className="font-semibold text-[var(--color-brand-text)] mb-1">Get notified when we hire</p>
                    <p className="text-sm text-[var(--color-brand-text-muted)] mb-6">Drop your email and we&apos;ll reach out when the right opportunity opens.</p>

                    {subDone ? (
                      <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-sm">
                        <CheckCircle size={16} /> You&apos;re on the list — we&apos;ll be in touch!
                      </div>
                    ) : (
                      <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="email"
                          required
                          value={subEmail}
                          onChange={e => setSubEmail(e.target.value)}
                          placeholder="your@email.com"
                          className="input-base flex-1"
                        />
                        <button
                          type="submit"
                          disabled={subLoading}
                          className="btn-primary px-6 py-3 shrink-0 disabled:opacity-60"
                        >
                          {subLoading ? "…" : <><Send size={14} /> Notify Me</>}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ) : (
            <div className="space-y-6">
              {careers.map((career, i) => (
                <ScrollReveal key={career._id} type="up" delay={i * 100}>
                  <div className="bg-white rounded-3xl p-8 border border-[#E8EEF8] hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 transition-all group">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">{career.department}</span>
                          <span className="flex items-center gap-1.5 text-xs font-medium text-gray-500"><MapPin size={14} />{career.location}</span>
                          <span className="flex items-center gap-1.5 text-xs font-medium text-gray-500"><Briefcase size={14} />{career.type}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-[#0B1220] mb-3">{career.title}</h3>
                        <p className="text-gray-500 line-clamp-2 leading-relaxed">{career.description}</p>
                      </div>
                      <button className="shrink-0 flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F8FAFF] text-blue-600 font-semibold group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        Apply Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </section>

        <div className="mt-32">
          <CTABand />
        </div>
      </main>
      
      <Footer />
    </>
  );
}
