"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CTABand from "../../components/CTABand";
import { apiFetch } from "../../../lib/api";

interface Article {
  title: string;
  category: string;
  content: string;
  publishedAt: string;
  imageUrl?: string;
}

export default function SingleArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    apiFetch<{ article: Article }>(`/api/news/${slug}`)
      .then((d) => setArticle(d.article))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-32 flex justify-center"><div className="animate-pulse w-32 h-8 bg-gray-200 rounded"></div></main>
        <Footer />
      </>
    );
  }

  if (error || !article) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-40 pb-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
          <Link href="/news" className="text-blue-600 hover:underline">← Back to News</Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/news" className="inline-flex items-center gap-2 text-sm text-[var(--color-brand-text-muted)] hover:text-[var(--color-brand-blue)] mb-8 transition-colors">
            <ArrowLeft size={16} /> Back to all news
          </Link>

          <header className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)]">
                {article.category}
              </span>
              <span className="text-sm text-[var(--color-brand-text-muted)] font-mono">
                {new Date(article.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-[var(--color-brand-text)] leading-tight">
              {article.title}
            </h1>
          </header>

          {article.imageUrl && (
            <div className="mb-12 rounded-2xl overflow-hidden aspect-[2/1] bg-gray-100">
              <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="prose prose-lg prose-blue max-w-none text-[var(--color-brand-text-muted)]" dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, "<br/>") }} />
        </article>

        <div className="mt-32">
          <CTABand />
        </div>
      </main>
      <Footer />
    </>
  );
}
