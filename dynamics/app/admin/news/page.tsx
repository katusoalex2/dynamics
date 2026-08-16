"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch } from "../../../lib/api";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react";

interface Article {
  _id: string;
  title: string;
  slug: string;
  category: string;
  isPublished: boolean;
  publishedAt: string;
  createdAt: string;
}

export default function AdminNewsPage() {
  const router = useRouter();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchArticles = () => {
    apiFetch<{ articles: Article[] }>("/api/news/all")
      .then((d) => setArticles(d.articles))
      .catch(() => toast.error("Failed to load articles."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchArticles(); }, []);

  const togglePublish = async (article: Article) => {
    try {
      await apiFetch(`/api/news/${article._id}`, {
        method: "PUT",
        body: JSON.stringify({ isPublished: !article.isPublished }),
      });
      toast.success(article.isPublished ? "Article unpublished." : "Article published!");
      fetchArticles();
    } catch {
      toast.error("Failed to update article.");
    }
  };

  const deleteArticle = async (id: string) => {
    if (!confirm("Delete this article? This cannot be undone.")) return;
    try {
      await apiFetch(`/api/news/${id}`, { method: "DELETE" });
      toast.success("Article deleted.");
      setArticles((prev) => prev.filter((a) => a._id !== id));
    } catch {
      toast.error("Failed to delete article.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#0B1220]">News Articles</h1>
          <p className="text-sm text-gray-500 mt-1">{articles.length} total articles</p>
        </div>
        <Link href="/admin/news/new" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors">
          <Plus size={16} /> New Article
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8EEF8] shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-400 text-sm">Loading...</div>
        ) : articles.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-400 mb-4">No articles yet.</p>
            <Link href="/admin/news/new" className="text-blue-600 font-semibold hover:underline text-sm">Create your first article →</Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E8EEF8] bg-[#F8FAFF]">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Category</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Date</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F4FF]">
              {articles.map((a) => (
                <tr key={a._id} className="hover:bg-[#F8FAFF] transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-[#0B1220] truncate max-w-[280px]">{a.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5 font-mono">/news/{a.slug}</p>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-600 font-medium">{a.category}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 hidden lg:table-cell">{new Date(a.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${a.isPublished ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {a.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => togglePublish(a)} title={a.isPublished ? "Unpublish" : "Publish"} className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                        {a.isPublished ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                      <button onClick={() => router.push(`/admin/news/${a._id}/edit`)} className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => deleteArticle(a._id)} className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
