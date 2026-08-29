import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FolderKanban, Plus, FileText, Calendar, Shield, Trash2, ShieldAlert } from 'lucide-react';
import Dialog from '../../components/common/Dialog';

export default function Projects() {
  const { projectId } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState([
    { id: 'proj-1', name: 'Production Gateway Security Audit', desc: 'Active verification audit for corporate primary IPSec gateway.', date: '2026-08-25', status: 'In Audit', count: 12 },
    { id: 'proj-2', name: 'Cloud IPsec Tunnel Benchmark', desc: 'Validation and latency benchmark sweep for multi-cloud staging.', date: '2026-08-29', status: 'Completed', count: 8 }
  ]);
  const [form, setForm] = useState({ name: '', desc: '' });

  const handleCreate = (e) => {
    e.preventDefault();
    const newProj = {
      id: `proj-${projects.length + 1}`,
      name: form.name,
      desc: form.desc,
      date: new Date().toISOString().split('T')[0],
      status: 'In Audit',
      count: 0
    };
    setProjects([...projects, newProj]);
    setIsModalOpen(false);
    setForm({ name: '', desc: '' });
  };

  // If viewing details of a specific project
  if (projectId) {
    const selected = projects.find(p => p.id === projectId) || projects[0];
    return (
      <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
        <div className="mb-6 flex gap-3 items-center">
          <Link to="/dashboard/projects" className="text-xs text-accentColor hover:underline">← Back to projects</Link>
        </div>

        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 mb-6">
          <div className="flex justify-between items-start flex-wrap gap-4 border-b border-borderColor pb-4 mb-4">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-textPrimary">{selected.name}</h1>
              <p className="text-xs text-textSecondary mt-1">Audit profile initialized: {selected.date}</p>
            </div>
            <span className="px-2.5 py-0.5 rounded text-xs bg-accentColor/15 text-accentColor border border-accentColor/30">
              {selected.status}
            </span>
          </div>

          <p className="text-xs md:text-sm text-textSecondary mb-6 leading-relaxed">
            {selected.desc}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor">
              <span className="text-textSecondary">Associated VPN Configs</span>
              <p className="text-sm font-semibold text-textPrimary mt-1">1 active tunnel profile</p>
            </div>
            <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor">
              <span className="text-textSecondary">Trace Capture Buffers</span>
              <p className="text-sm font-semibold text-textPrimary mt-1">{selected.count} PCAP traces logged</p>
            </div>
            <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor">
              <span className="text-textSecondary">Vulnerability Indicators</span>
              <p className="text-sm font-semibold text-dangerColor mt-1">0 critical threat vectors</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">Assessment Projects</h1>
          <p className="text-textSecondary text-sm">Organize and manage multiple VPN laboratory audit scopes.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none shadow-[0_0_12px_rgba(99,102,241,0.2)]"
        >
          <Plus size={14} />
          <span>New Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj) => (
          <div key={proj.id} className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex flex-col justify-between hover:border-accentColor/20 transition-all">
            <div>
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-sm text-textPrimary hover:text-accentColor transition-colors">
                  <Link to={`/dashboard/projects/${proj.id}`}>{proj.name}</Link>
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] bg-accentColor/10 border border-accentColor/20 text-accentColor font-bold">
                  {proj.status}
                </span>
              </div>
              <p className="text-xs text-textSecondary leading-relaxed mb-4">{proj.desc}</p>
            </div>

            <div className="flex justify-between items-center text-[10px] text-textSecondary border-t border-borderColor pt-4 mt-4">
              <span className="flex items-center gap-1">
                <Calendar size={11} />
                <span>Created {proj.date}</span>
              </span>
              <span className="flex items-center gap-1">
                <FileText size={11} />
                <span>{proj.count} traces captured</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Dialog Form */}
      <Dialog isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Assessment Project">
        <form onSubmit={handleCreate} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Project Name</label>
            <input 
              type="text" 
              className="w-full py-2 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors"
              placeholder="Primary VPN Gateway verification"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Scope Description</label>
            <textarea 
              className="w-full py-2 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors min-h-[80px]"
              placeholder="Inspect IKE Handshakes and GCM payload streams to ensure NIST SP 800-77 compliance."
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all border-none cursor-pointer"
          >
            Create Audit Scope
          </button>
        </form>
      </Dialog>
    </div>
  );
}
