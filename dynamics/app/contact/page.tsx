import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24">
        <section className="container-custom">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal type="up" className="text-center mb-16">
              <h1 className="text-h1 mb-6">Contact Us</h1>
              <p className="text-xl text-[var(--color-brand-text-muted)]">
                Get in touch with Luna Dynamics to discuss partnerships, projects, or press inquiries.
              </p>
            </ScrollReveal>

            <ScrollReveal type="fade" delay={200}>
              <div className="card-base p-8 md:p-12">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="label-base">First Name</label>
                      <input type="text" id="firstName" className="input-base" required />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="label-base">Last Name</label>
                      <input type="text" id="lastName" className="input-base" required />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="label-base">Work Email</label>
                    <input type="email" id="email" className="input-base" required />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="label-base">Subject</label>
                    <select id="subject" className="input-base text-white bg-[var(--color-brand-surface-inset)]" required>
                      <option value="" disabled selected>Select a subject...</option>
                      <option value="partnership">Partnership Inquiry</option>
                      <option value="project">Project Discussion</option>
                      <option value="press">Press / Media</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="label-base">Message</label>
                    <textarea id="message" rows={6} className="input-base resize-y" required></textarea>
                  </div>
                  
                  <button type="submit" className="btn-primary w-full py-4 text-lg mt-4">
                    Send Message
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
