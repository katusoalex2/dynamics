"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";
import { Users, Newspaper, Briefcase, Mail, TrendingUp } from "lucide-react";

interface Stats {
  totalUsers: number;
  totalArticles: number;
  activeOpenings: number;
  totalSubscribers: number;
}
interface RecentUser { _id: string; firstName: string; lastName: string; email: string; createdAt: string; }
interface RecentArticle { _id: string; title: string; category: string; isPublished: boolean; createdAt: string; }

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentUsers, setRecentUsers] = useState<RecentUser[]>([]);
  const [recentArticles, setRecentArticles] = useState<RecentArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ stats: Stats; recentUsers: RecentUser[]; recentArticles: RecentArticle[] }>("/api/admin/stats")
      .then((d) => { setStats(d.stats); setRecentUsers(d.recentUsers); setRecentArticles(d.recentArticles); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const STAT_CARDS = [
    { label: "Total Users", value: stats?.totalUsers ?? "-", icon: Users, color: "bg-blue-500", light: "bg-blue-50 text-blue-600" },
    { label: "Published Articles", value: stats?.totalArticles ?? "-", icon: Newspaper, color: "bg-emerald-500", light: "bg-emerald-50 text-emerald-600" },
    { label: "Active Openings", value: stats?.activeOpenings ?? "-", icon: Briefcase, color: "bg-violet-500", light: "bg-violet-50 text-violet-600" },
    { label: "Subscribers", value: stats?.totalSubscribers ?? "-", icon: Mail, color: "bg-orange-500", light: "bg-orange-50 text-orange-600" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-[#0B1220]">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of Luna Dynamics platform activity.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-white rounded-2xl border border-[#E8EEF8] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-gray-500">{card.label}</span>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.light}`}>
                  <Icon size={18} />
                </div>
              </div>
              <div className="text-3xl font-display font-bold text-[#0B1220]">
                {loading ? <span className="inline-block w-12 h-8 bg-gray-100 rounded animate-pulse" /> : card.value}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Articles */}
        <div className="bg-white rounded-2xl border border-[#E8EEF8] shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E8EEF8] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-blue-600" />
              <span className="font-semibold text-sm text-[#0B1220]">Recent Articles</span>
            </div>
            <a href="/admin/news" className="text-xs text-blue-600 hover:underline">View all</a>
          </div>
          <div className="divide-y divide-[#F0F4FF]">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="px-6 py-4 animate-pulse">
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-50 rounded w-1/3" />
                </div>
              ))
            ) : recentArticles.length === 0 ? (
              <div className="px-6 py-8 text-center text-sm text-gray-400">No articles yet</div>
            ) : (
              recentArticles.map((a) => (
                <div key={a._id} className="px-6 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#0B1220] truncate max-w-[240px]">{a.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{a.category} · {new Date(a.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${a.isPublished ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-500"}`}>
                    {a.isPublished ? "Published" : "Draft"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-2xl border border-[#E8EEF8] shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E8EEF8] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users size={16} className="text-blue-600" />
              <span className="font-semibold text-sm text-[#0B1220]">Recent Sign-ups</span>
            </div>
            <a href="/admin/users" className="text-xs text-blue-600 hover:underline">View all</a>
          </div>
          <div className="divide-y divide-[#F0F4FF]">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="px-6 py-4 animate-pulse">
                  <div className="h-4 bg-gray-100 rounded w-1/2 mb-2" />
                  <div className="h-3 bg-gray-50 rounded w-2/3" />
                </div>
              ))
            ) : recentUsers.length === 0 ? (
              <div className="px-6 py-8 text-center text-sm text-gray-400">No users yet</div>
            ) : (
              recentUsers.map((u) => (
                <div key={u._id} className="px-6 py-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600 shrink-0">
                    {u.firstName[0]}{u.lastName[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#0B1220]">{u.firstName} {u.lastName}</p>
                    <p className="text-xs text-gray-400 truncate">{u.email}</p>
                  </div>
                  <span className="ml-auto text-xs text-gray-400 shrink-0">{new Date(u.createdAt).toLocaleDateString()}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
