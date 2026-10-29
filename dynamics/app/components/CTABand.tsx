"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { Mail } from "lucide-react";
import toast from "react-hot-toast";
import { apiFetch } from "../../lib/api";

export default function CTABand() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await apiFetch("/api/newsletter/subscribe", {
        method: "POST",
        body: JSON.stringify({ email }),
        auth: false,
      });
      toast.success("Subscribed! Check your email for a welcome message.");
      setEmail("");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to subscribe.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden py-10 md:py-12 section-blue">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Glow blobs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[35vw] h-[25vh] bg-white/10 blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[25vw] h-[20vh] bg-[var(--color-brand-red)]/20 blur-[60px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10">
        <ScrollReveal type="up" className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white leading-tight mb-2">
            Stay Ahead of the Curve
          </h2>

          <p className="text-base md:text-lg text-white/85 mb-6 max-w-xl mx-auto leading-relaxed">
            Subscribe to our newsletter for the latest insights on African engineering, infrastructure and technology innovation.
          </p>

          <form 
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:flex-1 px-5 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 bg-[var(--color-brand-red)] hover:bg-[var(--color-brand-red-deep)] text-white font-semibold transition-all duration-300 gap-2 shadow-lg shadow-red-950/30 shrink-0 rounded-none disabled:opacity-60 disabled:cursor-not-allowed text-sm"
            >
              <Mail size={16} />
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </form>

          {/* Trust signals */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-6 text-white/65 text-xs sm:text-sm">
            {["African-owned & operated", "Cross-sector expertise", "Partnership-first approach"].map(
              (item) => (
                <span key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                  {item}
                </span>
              )
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
