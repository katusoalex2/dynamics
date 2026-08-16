"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiFetch } from "../../../../lib/api";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";

const CATEGORIES = ["Aerospace", "Energy", "Engineering", "Research", "Company", "Partnership"];

function slugify(text: string) {
  return text.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}

export default function NewArticlePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "", slug: "", excerpt: "", content: "",
    category: "Company", imageUrl: "", isPublished: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "title" ? { slug: slugify(value) } : {}),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiFetch("/api/news", { method: "POST", body: JSON.stringify(form) });
      toast.success("Article created!");
      router.push("/admin/news");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to create article.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/news" className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-display font-bold text-[#0B1220]">New Article</h1>
          <p className="text-sm text-gray-500">Create a new news article</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E8EEF8] shadow-sm p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title *</label>
            <input name="title" value={form.title} onChange={handleChange} required
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
              placeholder="Article title..." />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Slug (auto-generated)</label>
            <input name="slug" value={form.slug} onChange={handleChange} required
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
              placeholder="url-friendly-slug" />
            <p className="text-xs text-gray-400 mt-1">Will appear at: /news/{form.slug || "slug"}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category *</label>
            <select name="category" value={form.category} onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all">
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Image URL</label>
            <input name="imageUrl" value={form.imageUrl} onChange={handleChange} type="url"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
              placeholder="https://..." />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Excerpt *</label>
            <textarea name="excerpt" value={form.excerpt} onChange={handleChange} required rows={2}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all resize-none"
              placeholder="Short summary shown on the news list page..." />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Content *</label>
            <textarea name="content" value={form.content} onChange={handleChange} required rows={12}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all resize-y font-mono"
              placeholder="Full article content..." />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#E8EEF8]">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.isPublished}
              onChange={(e) => setForm((p) => ({ ...p, isPublished: e.target.checked }))}
              className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500" />
            <span className="text-sm font-semibold text-gray-700">Publish immediately</span>
          </label>
          <div className="flex gap-3">
            <Link href="/admin/news" className="px-5 py-2.5 rounded-xl border border-[#E8EEF8] text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
              Cancel
            </Link>
            <button type="submit" disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors disabled:opacity-60">
              {loading ? "Saving..." : "Save Article"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
