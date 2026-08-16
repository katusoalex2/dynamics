import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTABand from "../components/CTABand";
import ScrollReveal from "../components/ScrollReveal";
import { ArrowRight, Globe, Users, Building, Lightbulb } from "lucide-react";

export default function PartnershipsPage() {
  const benefits = [
    { icon: Globe, title: "Global Reach, Local Impact", desc: "Access our deep understanding of African markets and regulatory environments combined with world-class engineering standards." },
    { icon: Building, title: "Co-Development", desc: "Collaborate with our R&D teams to adapt your existing technologies for rugged, resource-constrained environments." },
    { icon: Users, title: "Capacity Building", desc: "Engage in technology transfer programs that upskill local talent and build sustainable local supply chains." },
    { icon: Lightbulb, title: "Innovation Pilots", desc: "Run rapid pilot programs using our prototyping facilities and regulatory sandboxes across multiple African jurisdictions." }
  ];

  return (
    <>
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24">
        <section className="container-custom mb-24">
          <ScrollReveal type="up" className="max-w-4xl">
            <h1 className="text-h1 mb-6">Partner With Us</h1>
            <p className="text-xl text-[var(--color-brand-text-muted)] leading-relaxed">
              We collaborate with forward-thinking governments, enterprises, and research institutions to build technology that moves the continent forward.
            </p>
          </ScrollReveal>
        </section>

        <section className="container-custom mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {benefits.map((benefit, i) => {
               const Icon = benefit.icon;
               return (
                 <ScrollReveal key={i} type="up" delay={i * 100}>
                   <div className="card-base p-8 h-full bg-[var(--color-brand-surface)]">
                     <div className="w-12 h-12 rounded-lg bg-[var(--color-brand-blue)]/10 flex items-center justify-center mb-6 text-[var(--color-brand-blue)]">
                       <Icon size={24} />
                     </div>
                     <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                     <p className="text-[var(--color-brand-text-muted)]">{benefit.desc}</p>
                   </div>
                 </ScrollReveal>
               );
             })}
          </div>
        </section>
        
        {/* Contact section is similar to the contact page, but more focused on partnership */}
        <section className="container-custom mb-32">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal type="fade">
              <div className="card-base p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-brand-blue)]/5 blur-3xl rounded-full pointer-events-none"></div>
                
                <h2 className="text-h2 mb-2">Start a Conversation</h2>
                <p className="text-[var(--color-brand-text-muted)] mb-8">Fill out the form below and our partnership team will reach out to schedule an initial discovery call.</p>
                
                <form className="space-y-6 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="label-base">Full Name</label>
                      <input type="text" id="name" className="input-base" required />
                    </div>
                    <div>
                      <label htmlFor="organization" className="label-base">Organization</label>
                      <input type="text" id="organization" className="input-base" required />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="label-base">Work Email</label>
                      <input type="email" id="email" className="input-base" required />
                    </div>
                    <div>
                      <label htmlFor="type" className="label-base">Partnership Type</label>
                      <select id="type" className="input-base text-blue bg-[var(--color-brand-surface-inset)]" required>
                        <option value="" disabled selected>Select type...</option>
                        <option value="commercial">Commercial/Enterprise</option>
                        <option value="government">Government/Public Sector</option>
                        <option value="academic">Academic/Research</option>
                        <option value="investor">Investment</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="label-base">How can we work together?</label>
                    <textarea id="message" rows={5} className="input-base resize-y" required></textarea>
                  </div>
                  
                  <button type="submit" className="btn-primary w-full py-4 text-lg mt-4">
                    Submit Inquiry <ArrowRight size={20} />
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </section>

      </main>
      
      <Footer />
    </>
  );
}
