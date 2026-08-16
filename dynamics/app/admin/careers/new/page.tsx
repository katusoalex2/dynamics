"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiFetch } from "../../../../lib/api";
import toast from "react-hot-toast";
import { ArrowLeft, X, Plus } from "lucide-react";

const DEPARTMENTS = ["Aerospace", "Energy", "Engineering", "Research", "Operations", "Administration", "Finance"];
const TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

export default function NewCareerPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [reqInput, setReqInput] = useState("");
  const [form, setForm] = useState({
    title: "", department: "Engineering", location: "", type: "Full-time",
    description: "", requirements: [] as string[], isActive: true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const addRequirement = () => {
    const trimmed = reqInput.trim();
    if (trimmed && !form.requirements.includes(trimmed)) {
      setForm((prev) => ({ ...prev, requirements: [...prev.requirements, trimmed] }));
      setReqInput("");
    }
  };

  const removeRequirement = (req: string) => {
    setForm((prev) => ({ ...prev, requirements: prev.requirements.filter((r) => r !== req) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiFetch("/api/careers", { method: "POST", body: JSON.stringify(form) });
      toast.success("Opening created!");
      router.push("/admin/careers");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to create opening.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/careers" className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"><ArrowLeft size={18} /></Link>
        <div>
          <h1 className="text-2xl font-display font-bold text-[#0B1220]">New Opening</h1>
          <p className="text-sm text-gray-500">Create a new career opportunity</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E8EEF8] shadow-sm p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Job Title *</label>
            <input name="title" value={form.title} onChange={handleChange} required className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all" placeholder="e.g. Senior Aerospace Engineer" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Department *</label>
            <select name="department" value={form.department} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all">
              {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Type *</label>
            <select name="type" value={form.type} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all">
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location *</label>
            <input name="location" value={form.location} onChange={handleChange} required className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all" placeholder="e.g. Nairobi, Kenya (Hybrid)" />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description *</label>
            <textarea name="description" value={form.description} onChange={handleChange} required rows={6} className="w-full px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all resize-y" placeholder="Describe the role, responsibilities, and what success looks like..." />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Requirements</label>
            <div className="flex gap-2 mb-3">
              <input value={reqInput} onChange={(e) => setReqInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addRequirement(); } }}
                className="flex-1 px-4 py-2.5 rounded-xl border border-[#E8EEF8] bg-[#F8FAFF] text-[#0B1220] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                placeholder="Add a requirement and press Enter..." />
              <button type="button" onClick={addRequirement} className="px-4 py-2.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">
                <Plus size={16} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {form.requirements.map((req) => (
                <span key={req} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                  {req}
                  <button type="button" onClick={() => removeRequirement(req)} className="hover:text-red-500 transition-colors"><X size={12} /></button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#E8EEF8]">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))} className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500" />
            <span className="text-sm font-semibold text-gray-700">Active (visible to candidates)</span>
          </label>
          <div className="flex gap-3">
            <Link href="/admin/careers" className="px-5 py-2.5 rounded-xl border border-[#E8EEF8] text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">Cancel</Link>
            <button type="submit" disabled={loading} className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors disabled:opacity-60">
              {loading ? "Creating..." : "Create Opening"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
