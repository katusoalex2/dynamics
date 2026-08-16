"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTABand from "../components/CTABand";
import ScrollReveal from "../components/ScrollReveal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { apiFetch } from "../../lib/api";

interface Article {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: string;
}

export default function NewsPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ articles: Article[] }>("/api/news?limit=12")
      .then((d) => setArticles(d.articles))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24">
        <section className="container-custom mb-16">
          <ScrollReveal type="up" className="max-w-4xl">
            <h1 className="text-h1 mb-6">News & Insights</h1>
            <p className="text-xl text-[var(--color-brand-text-muted)]">
              Latest updates, technical deep-dives, and announcements from Luna Dynamics.
            </p>
          </ScrollReveal>
        </section>

        <section className="container-custom mb-32">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card-base p-8 h-[300px] animate-pulse bg-white border border-gray-100 rounded-xl">
                  <div className="flex justify-between mb-6">
                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                    <div className="h-6 bg-gray-200 rounded-full w-20"></div>
                  </div>
                  <div className="h-6 bg-gray-200 rounded w-full mb-3"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-6"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border border-[var(--color-brand-border)]">
              <h3 className="text-xl font-bold text-[var(--color-brand-text)] mb-2">No articles found</h3>
              <p className="text-[var(--color-brand-text-muted)]">Check back later for updates.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, i) => (
                <ScrollReveal key={article._id} type="up" delay={i * 100}>
                  <Link href={`/news/${article.slug}`} className="block h-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-blue)] rounded-xl">
                    <div className="card-base p-8 h-full flex flex-col bg-[var(--color-brand-surface)] hover:bg-[var(--color-brand-surface-inset)] transition-colors border-[var(--color-brand-border)] hover:border-[var(--color-brand-blue)]">
                      <div className="flex justify-between items-center mb-6">
                        <span className="font-mono text-xs text-[var(--color-brand-text-muted)]">
                          {new Date(article.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                        </span>
                        <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)] border border-[var(--color-brand-blue)]/20">
                          {article.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-4 group-hover:text-[var(--color-brand-blue)] transition-colors line-clamp-3">
                        {article.title}
                      </h3>
                      <p className="text-sm text-[var(--color-brand-text-muted)] mb-8 flex-grow line-clamp-3">
                        {article.excerpt}
                      </p>
                      <div className="mt-auto flex items-center gap-2 text-[var(--color-brand-text-muted)] group-hover:text-[var(--color-brand-blue)] transition-colors font-mono text-sm">
                        Read Article <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </section>

        <CTABand />
      </main>
      
      <Footer />
    </>
  );
}
