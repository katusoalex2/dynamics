import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollReveal from "../../components/ScrollReveal";

export default function TermsPage() {
  return (
    <>
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24">
        <section className="container-custom">
          <ScrollReveal type="up" className="max-w-3xl mx-auto">
            <h1 className="text-h1 mb-6">Terms of Use</h1>
            <p className="font-mono text-sm text-[var(--color-brand-text-muted)] mb-12">Last Updated: October 2026</p>
            
            <div className="prose prose-invert prose-brand max-w-none">
               <p className="text-[var(--color-brand-text-muted)] mb-8">
                  By accessing or using the Luna Dynamics website and services, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the service.
               </p>

               <h2 className="text-2xl font-bold mt-12 mb-4">1. Intellectual Property</h2>
               <p className="text-[var(--color-brand-text-muted)] mb-4">
                  The Service and its original content, features, and functionality are and will remain the exclusive property of Luna Dynamics and its licensors. The Service is protected by copyright, trademark, and other laws of both the local jurisdiction and foreign countries.
               </p>

               <h2 className="text-2xl font-bold mt-12 mb-4">2. Partner Portal Access</h2>
               <p className="text-[var(--color-brand-text-muted)] mb-4">
                  If you are provided access to the partner portal, you are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password, whether your password is with our Service or a third-party service.
               </p>

               <h2 className="text-2xl font-bold mt-12 mb-4">3. Limitation of Liability</h2>
               <p className="text-[var(--color-brand-text-muted)] mb-4">
                  In no event shall Luna Dynamics, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
               </p>
            </div>
          </ScrollReveal>
        </section>
      </main>
      
      <Footer />
    </>
  );
}
