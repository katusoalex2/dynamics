'use client';
import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function AdminProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any>(null);
  const [formData, setFormData] = useState({ order: 0, title: '', category: '', client: '', image: '', summary: '', desc: '', outcomes: '' });

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      outcomes: formData.outcomes.split('\n').filter(Boolean),
    };
    try {
      if (editing) {
        await fetch(`/api/projects/${editing._id}`, { method: 'PUT', body: JSON.stringify(payload) });
      } else {
        await fetch('/api/projects', { method: 'POST', body: JSON.stringify(payload) });
      }
      setEditing(null);
      setFormData({ order: 0, title: '', category: '', client: '', image: '', summary: '', desc: '', outcomes: '' });
      fetchProjects();
    } catch (e) {
      alert('Error saving project');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      fetchProjects();
    } catch (e) {
      alert('Error deleting project');
    }
  };

  const openEdit = (proj: any) => {
    setEditing(proj);
    setFormData({ ...proj, outcomes: proj.outcomes?.join('\n') || '' });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Projects Showcase</h2>
        {!editing && (
          <button onClick={() => setEditing({})} className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 text-sm font-medium">
            <Plus size={16} /> Add Project
          </button>
        )}
      </div>

      {editing ? (
        <form onSubmit={handleSave} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4 max-w-2xl">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Title</label>
              <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border p-2 rounded" />
            </div>
            <div className="w-32">
              <label className="block text-sm font-medium mb-1">Order</label>
              <input type="number" required value={formData.order} onChange={e => setFormData({...formData, order: +e.target.value})} className="w-full border p-2 rounded" />
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Category</label>
              <input required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full border p-2 rounded" />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Client</label>
              <input required value={formData.client} onChange={e => setFormData({...formData, client: e.target.value})} className="w-full border p-2 rounded" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Image URL/Path (e.g., /solutions/drone2.png)</label>
            <input required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full border p-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Summary (Short)</label>
            <input required value={formData.summary} onChange={e => setFormData({...formData, summary: e.target.value})} className="w-full border p-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description (Long)</label>
            <textarea required value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} className="w-full border p-2 rounded h-24" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Outcomes (One per line)</label>
            <textarea value={formData.outcomes} onChange={e => setFormData({...formData, outcomes: e.target.value})} className="w-full border p-2 rounded h-32" />
          </div>
          <div className="flex gap-2 pt-4">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
            <button type="button" onClick={() => setEditing(null)} className="bg-gray-200 px-4 py-2 rounded">Cancel</button>
          </div>
        </form>
      ) : (
        <div className="grid gap-4">
          {projects.map(proj => (
            <div key={proj._id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex justify-between items-center">
              <div>
                <p className="font-bold text-gray-800">{proj.title} <span className="text-xs font-normal bg-gray-100 px-2 py-1 rounded ml-2">{proj.category}</span></p>
                <p className="text-sm text-gray-500 line-clamp-1">Client: {proj.client}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(proj)} className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Edit2 size={16} /></button>
                <button onClick={() => handleDelete(proj._id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
          {projects.length === 0 && <p className="text-gray-500">No projects found.</p>}
        </div>
      )}
    </div>
  );
}
