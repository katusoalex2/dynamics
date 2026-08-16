"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../../../lib/api";
import toast from "react-hot-toast";
import { Mail, Send, Trash2 } from "lucide-react";

interface Subscriber { _id: string; email: string; subscribedAt: string; }

export default function AdminNewsletterPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [broadcast, setBroadcast] = useState({ subject: "", htmlContent: "" });

  useEffect(() => {
    apiFetch<{ subscribers: Subscriber[] }>("/api/newsletter/subscribers")
      .then((d) => setSubscribers(d.subscribers))
      .catch(() => toast.error("Failed to load subscribers."))
      .finally(() => setLoading(false));
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirm(`Send this newsletter to ${subscribers.length} subscribers?`)) return;
    setSending(true);
    try {
      const res = await apiFetch<{ message: string }>("/api/newsletter/send", {
        method: "POST",
        body: JSON.stringify(broadcast),
      });
      toast.success(res.message);
      setBroadcast({ subject: "", htmlContent: "" });
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to send newsletter.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-[#0B1220]">Newsletter</h1>
        <p className="text-sm text-gray-500 mt-1">{subscribers.length} active subscribers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subscriber List */}
        <div className="bg-white rounded-2xl border border-[#E8EEF8] shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E8EEF8] flex items-center gap-2">
            <Mail size={16} className="text-blue-600" />
            <span className="font-semibold text-sm text-[#0B1220]">Subscribers</span>
          </div>
          <div className="overflow-y-auto max-h-[480px] divide-y divide-[#F0F4FF]">
            {loading ? (
              <div className="p-8 text-center text-gray-400 text-sm">Loading...</div>
            ) : subscribers.length === 0 ? (
              <div className="p-8 text-center text-gray-400 text-sm">No subscribers yet.</div>
            ) : (
              subscribers.map((s) => (
                <div key={s._id} className="px-6 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm text-[#0B1220] truncate">{s.email}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{new Date(s.subscribedAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Compose & Send */}
        <div className="bg-white rounded-2xl border border-[#E8EEF8] shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E8EEF8] flex items-center gap-2">
            <Send size={16} className="text-blue-600" />
            <span className="font-semibold text-sm text-[#0B1220]">Send Newsletter</span>
          </div>
          <form onSubmit={handleSend} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject *</label>
              <input
                value={broadcast.subject}
                onChange={(e) => setBroadcast((p) => ({ ...p, subject: e.target.value }))}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                placeholder="Newsletter subject line..."
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Content (HTML supported) *</label>
              <textarea
                value={broadcast.htmlContent}
                onChange={(e) => setBroadcast((p) => ({ ...p, htmlContent: e.target.value }))}
                required rows={12}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all resize-y font-mono"
                placeholder="<h2>Newsletter heading</h2>&#10;<p>Your newsletter content here...</p>"
              />
              <p className="text-xs text-gray-400 mt-1">HTML is supported. An unsubscribe link will be appended automatically.</p>
            </div>
            <button
              type="submit" disabled={sending || subscribers.length === 0}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Send size={16} />
              {sending ? "Sending..." : `Send to ${subscribers.length} Subscribers`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
