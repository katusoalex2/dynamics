"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { apiFetch } from "../../../../../lib/api";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";

const CATEGORIES = ["Aerospace", "Energy", "Engineering", "Research", "Company", "Partnership"];

export default function EditArticlePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({
    title: "", slug: "", excerpt: "", content: "",
    category: "Company", imageUrl: "", isPublished: false,
  });

  useEffect(() => {
    apiFetch<{ articles: { _id: string; title: string; slug: string; excerpt: string; content: string; category: string; imageUrl: string; isPublished: boolean }[] }>("/api/news/all")
      .then((d) => {
        const article = d.articles.find((a) => a._id === id);
        if (article) setForm({ title: article.title, slug: article.slug, excerpt: article.excerpt, content: article.content, category: article.category, imageUrl: article.imageUrl || "", isPublished: article.isPublished });
        else toast.error("Article not found.");
      })
      .catch(() => toast.error("Failed to load article."))
      .finally(() => setFetching(false));
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiFetch(`/api/news/${id}`, { method: "PUT", body: JSON.stringify(form) });
      toast.success("Article updated!");
      router.push("/admin/news");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to update.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="p-8 text-center text-gray-400 text-sm">Loading article...</div>;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/news" className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"><ArrowLeft size={18} /></Link>
        <div>
          <h1 className="text-2xl font-display font-bold text-[#0B1220]">Edit Article</h1>
          <p className="text-sm text-gray-500 truncate max-w-xs">{form.title}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E8EEF8] shadow-sm p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title *</label>
            <input name="title" value={form.title} onChange={handleChange} required className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Slug</label>
            <input name="slug" value={form.slug} onChange={handleChange} required className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category *</label>
            <select name="category" value={form.category} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all">
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Image URL</label>
            <input name="imageUrl" value={form.imageUrl} onChange={handleChange} type="url" className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Excerpt *</label>
            <textarea name="excerpt" value={form.excerpt} onChange={handleChange} required rows={2} className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all resize-none" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Content *</label>
            <textarea name="content" value={form.content} onChange={handleChange} required rows={12} className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all resize-y font-mono" />
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-[#E8EEF8]">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm((p) => ({ ...p, isPublished: e.target.checked }))} className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500" />
            <span className="text-sm font-semibold text-gray-700">Published</span>
          </label>
          <div className="flex gap-3">
            <Link href="/admin/news" className="px-5 py-2.5 rounded-xl border border-[#E8EEF8] text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">Cancel</Link>
            <button type="submit" disabled={loading} className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors disabled:opacity-60">
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
