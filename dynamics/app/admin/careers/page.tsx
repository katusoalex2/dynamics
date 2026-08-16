"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch } from "../../../lib/api";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight } from "lucide-react";

interface Career {
  _id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  isActive: boolean;
  createdAt: string;
}

export default function AdminCareersPage() {
  const router = useRouter();
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCareers = () => {
    apiFetch<{ careers: Career[] }>("/api/careers/all")
      .then((d) => setCareers(d.careers))
      .catch(() => toast.error("Failed to load openings."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCareers(); }, []);

  const toggleActive = async (career: Career) => {
    try {
      await apiFetch(`/api/careers/${career._id}`, { method: "PUT", body: JSON.stringify({ isActive: !career.isActive }) });
      toast.success(career.isActive ? "Opening deactivated." : "Opening activated!");
      fetchCareers();
    } catch { toast.error("Failed to update opening."); }
  };

  const deleteCareer = async (id: string) => {
    if (!confirm("Delete this opening?")) return;
    try {
      await apiFetch(`/api/careers/${id}`, { method: "DELETE" });
      toast.success("Opening deleted.");
      setCareers((prev) => prev.filter((c) => c._id !== id));
    } catch { toast.error("Failed to delete."); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#0B1220]">Career Openings</h1>
          <p className="text-sm text-gray-500 mt-1">{careers.filter((c) => c.isActive).length} active openings</p>
        </div>
        <Link href="/admin/careers/new" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors">
          <Plus size={16} /> New Opening
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8EEF8] shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-400 text-sm">Loading...</div>
        ) : careers.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-400 mb-4">No openings yet.</p>
            <Link href="/admin/careers/new" className="text-blue-600 font-semibold hover:underline text-sm">Create your first opening →</Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E8EEF8] bg-[#F8FAFF]">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Department</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Type</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F4FF]">
              {careers.map((c) => (
                <tr key={c._id} className="hover:bg-[#F8FAFF] transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-[#0B1220]">{c.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{c.location}</p>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="text-xs px-2 py-1 rounded-full bg-violet-50 text-violet-600 font-medium">{c.department}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 hidden lg:table-cell">{c.type}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${c.isActive ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {c.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => toggleActive(c)} title={c.isActive ? "Deactivate" : "Activate"} className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                        {c.isActive ? <ToggleRight size={15} className="text-green-500" /> : <ToggleLeft size={15} />}
                      </button>
                      <button onClick={() => router.push(`/admin/careers/${c._id}/edit`)} className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => deleteCareer(c._id)} className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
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
