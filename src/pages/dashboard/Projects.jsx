import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  FolderKanban, Plus, FileText, Calendar, Shield, Trash2, 
  ShieldAlert, User, Server, Tag, Play, Info, Activity, Sliders, Network, Cpu 
} from 'lucide-react';
import Dialog from '../../components/common/Dialog';

export default function Projects({ isDemoMode }) {
  const { projectId } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (!isDemoMode) {
      setProjects([]);
    } else {
      setProjects([
        {
          id: 'proj-1',
          name: 'Production Gateway Security Audit',
          desc: 'Active verification audit for corporate primary IPSec gateway.',
          owner: 'Operator Alpha',
          environment: 'Staging Lab',
          tags: ['Compliance', 'IKEv2', 'NIST'],
          ipVersion: 'IPv4',
          objective: 'NIST SP 800-77 Rev 1 baseline cryptographic audit checks.',
          status: 'Active',
          created: '2026-08-25',
          securityScore: 87,
          testbeds: 3,
          captures: 5,
          packets: '32,450',
          findings: 4,
          reports: 2,
          aiConfidence: '97.8%'
        },
        {
          id: 'proj-2',
          name: 'Cloud IPsec Tunnel Benchmark',
          desc: 'Validation and latency benchmark sweep for multi-cloud staging.',
          owner: 'Auditor Beta',
          environment: 'Development Lab',
          tags: ['Benchmark', 'Dual-Stack', 'AES-GCM'],
          ipVersion: 'Dual Stack',
          objective: 'Verify key exchange speed differences across MODP vs ECDH groups.',
          status: 'Completed',
          created: '2026-08-29',
          securityScore: 94,
          testbeds: 1,
          captures: 3,
          packets: '14,200',
          findings: 1,
          reports: 1,
          aiConfidence: '98.5%'
        },
        {
          id: 'proj-3',
          name: 'Legacy Branch VPN Ingestion check',
          desc: 'Determine timing obfuscation efficiency of legacy branches.',
          owner: 'Operator Alpha',
          environment: 'Laboratory 1',
          tags: ['Legacy', 'Transport-Mode'],
          ipVersion: 'IPv4',
          objective: 'Analyze sequence vulnerabilities in Transport modes.',
          status: 'Draft',
          created: '2026-08-30',
          securityScore: 68,
          testbeds: 1,
          captures: 2,
          packets: '4,200',
          findings: 2,
          reports: 0,
          aiConfidence: '94.2%'
        }
      ]);
    }
  }, [isDemoMode]);

  const [form, setForm] = useState({
    name: '',
    desc: '',
    environment: 'Laboratory 1',
    owner: 'Operator Alpha',
    tags: 'Compliance, Staging',
    ipVersion: 'IPv4',
    objective: 'NIST Compliance checks'
  });

  const handleCreate = (e) => {
    e.preventDefault();
    const newProj = {
      id: `proj-${projects.length + 1}`,
      name: form.name,
      desc: form.desc,
      owner: form.owner,
      environment: form.environment,
      tags: form.tags.split(',').map(t => t.trim()),
      ipVersion: form.ipVersion,
      objective: form.objective,
      status: 'Draft',
      created: new Date().toISOString().split('T')[0],
      securityScore: 100,
      testbeds: 0,
      captures: 0,
      packets: '0',
      findings: 0,
      reports: 0,
      aiConfidence: '0%'
    };
    setProjects([...projects, newProj]);
    setIsModalOpen(false);
    setForm({ name: '', desc: '', environment: 'Laboratory 1', owner: 'Operator Alpha', tags: 'Compliance, Staging', ipVersion: 'IPv4', objective: 'NIST Compliance checks' });
  };

  const getStatusColor = (status) => {
    switch (status.toUpperCase()) {
      case 'ACTIVE': return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
      case 'COMPLETED': return 'bg-blue-500/10 border-blue-500/20 text-blue-400';
      case 'ARCHIVED': return 'bg-gray-500/10 border-gray-500/20 text-gray-400';
      default: return 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'; // Draft
    }
  };

  // ----------------------------------------------------
  // ROUTE 1: Project Details & Dashboard Dashboard (/projects/:projectId)
  // ----------------------------------------------------
  if (projectId) {
    const selected = projects.find(p => p.id === projectId) || projects[0];

    return (
      <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
        
        {/* Back navigation header */}
        <div className="flex justify-between items-center">
          <Link to="/dashboard/projects" className="text-xs text-accentColor hover:underline">← Back to projects list</Link>
          <span className="text-[10px] text-textSecondary font-mono uppercase bg-bgSecondary border border-borderColor py-1 px-3 rounded-lg">
            SIMULATION MODE: RESEARCH WORKSPACE
          </span>
        </div>

        {/* Project summary banner card */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-4">
          <div className="flex justify-between items-start flex-wrap gap-4 border-b border-borderColor pb-4">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-textPrimary">{selected.name}</h1>
              <p className="text-xs text-textSecondary mt-1">Audit objective: <strong className="text-textPrimary font-semibold">{selected.objective}</strong></p>
            </div>
            <span className={`px-2.5 py-0.5 rounded text-xs font-bold uppercase border ${getStatusColor(selected.status)}`}>
              {selected.status}
            </span>
          </div>

          <p className="text-xs text-textSecondary leading-relaxed">{selected.desc}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-textSecondary mt-2">
            <div className="flex items-center gap-2">
              <User size={13} className="text-accentColor" />
              <span>Owner: {selected.owner}</span>
            </div>
            <div className="flex items-center gap-2">
              <Server size={13} className="text-accentColor" />
              <span>Env: {selected.environment}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={13} className="text-accentColor" />
              <span>Created: {selected.created}</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag size={13} className="text-accentColor" />
              <span>IP Stack: {selected.ipVersion}</span>
            </div>
          </div>
        </div>

        {/* Core Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {[
            { label: 'Security Score', val: `${selected.securityScore}/100`, icon: Shield, color: 'text-successColor' },
            { label: 'Active Testbeds', val: selected.testbeds, icon: Sliders, color: 'text-accentColor' },
            { label: 'PCAP Captures', val: selected.captures, icon: Network, color: 'text-sky-400' },
            { label: 'Packets Analyzed', val: selected.packets, icon: Activity, color: 'text-indigo-400' },
            { label: 'Audit Findings', val: selected.findings, icon: ShieldAlert, color: 'text-warningColor' },
            { label: 'AI Confidence', val: selected.aiConfidence, icon: Cpu, color: 'text-purple-400' }
          ].map((item, idx) => (
            <div key={idx} className="bg-bgSecondary border border-borderColor rounded-xl p-4 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-[9px] text-textSecondary uppercase font-bold leading-none">{item.label}</span>
                <item.icon size={13} className={item.color} />
              </div>
              <strong className="text-lg font-extrabold text-textPrimary leading-none mt-3.5 block">{item.val}</strong>
            </div>
          ))}
        </div>

        {/* Tab content listings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col gap-4 shadow-xl">
            <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">Project Resources Index</h3>
            
            <div className="flex flex-col gap-3 font-sans text-xs">
              <div className="p-3 bg-bgTertiary/40 rounded border border-borderColor flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Sliders size={14} className="text-accentColor" />
                  <div>
                    <span className="font-bold text-textPrimary block">VPN Testbeds profiles</span>
                    <span className="text-[10px] text-textSecondary">IPsec modes, tunnel properties configured.</span>
                  </div>
                </div>
                <Link to="/dashboard/testbeds" className="text-xs text-accentColor hover:underline">Manage &rarr;</Link>
              </div>

              <div className="p-3 bg-bgTertiary/40 rounded border border-borderColor flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Network size={14} className="text-accentColor" />
                  <div>
                    <span className="font-bold text-textPrimary block">PCAP captures traces</span>
                    <span className="text-[10px] text-textSecondary">Raw packet payloads logged during diagnostic runs.</span>
                  </div>
                </div>
                <Link to="/dashboard/captures" className="text-xs text-accentColor hover:underline">Inspect &rarr;</Link>
              </div>

              <div className="p-3 bg-bgTertiary/40 rounded border border-borderColor flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-accentColor" />
                  <div>
                    <span className="font-bold text-textPrimary block">Compliance Reports</span>
                    <span className="text-[10px] text-textSecondary">Printable executive compliance certifications.</span>
                  </div>
                </div>
                <Link to="/dashboard/reports" className="text-xs text-accentColor hover:underline">View &rarr;</Link>
              </div>
            </div>
          </div>

          {/* Recent activities */}
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl">
            <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-4">Project Audit History</h3>
            <div className="flex flex-col gap-4 font-mono text-[10px] text-textSecondary leading-relaxed">
              <div className="border-l-2 border-borderColor pl-3">
                <span className="text-textPrimary block">Compliance report generated</span>
                <span className="text-[9px] text-textSecondary/50 mt-0.5">Aug 29, 23:30</span>
              </div>
              <div className="border-l-2 border-borderColor pl-3">
                <span className="text-textPrimary block">AI flow classifier sweep complete</span>
                <span className="text-[9px] text-textSecondary/50 mt-0.5">Aug 29, 22:15</span>
              </div>
              <div className="border-l-2 border-borderColor pl-3">
                <span className="text-textPrimary block">Simulation trace buffer started</span>
                <span className="text-[9px] text-textSecondary/50 mt-0.5">Aug 28, 14:30</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    );
  }

  // ----------------------------------------------------
  // ROUTE 2: Projects Overview Table Catalog (/projects)
  // ----------------------------------------------------
  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
      
      {/* Simulation Alert Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">PROJECT NAMESPACE WORKSPACE</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            Projects separate configurations, traces, and neural classifier scopes. Created projects exist inside simulated memory namespaces.
          </p>
        </div>
      </div>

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

      {/* Grid of project cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj) => (
          <div key={proj.id} className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col justify-between hover:border-accentColor/20 transition-all shadow-xl">
            <div>
              <div className="flex justify-between items-start mb-3 gap-2">
                <h3 className="font-bold text-sm text-textPrimary hover:text-accentColor transition-colors">
                  <Link to={`/dashboard/projects/${proj.id}`}>{proj.name}</Link>
                </h3>
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${getStatusColor(proj.status)}`}>
                  {proj.status}
                </span>
              </div>
              <p className="text-xs text-textSecondary leading-relaxed mb-4">{proj.desc}</p>
            </div>

            <div className="flex justify-between items-center text-[10px] text-textSecondary border-t border-borderColor pt-4 mt-4 font-mono">
              <span className="flex items-center gap-1 font-sans">
                <Calendar size={12} className="text-accentColor" />
                <span>Created {proj.created}</span>
              </span>
              <span className="flex items-center gap-1 font-sans">
                <FileText size={12} className="text-accentColor" />
                <span>{proj.captures} traces captured</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Wizard Dialog Form modal */}
      <Dialog isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Assessment Project">
        <form onSubmit={handleCreate} className="flex flex-col gap-4 text-xs font-sans">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Project Name</label>
            <input 
              type="text" 
              className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
              placeholder="Primary VPN Gateway verification"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Scope Description</label>
            <textarea 
              className="w-full py-2 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor min-h-[60px]"
              placeholder="Inspect IKE handshakes and ciphers strength limits..."
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Environment</label>
              <select 
                className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs cursor-pointer outline-none"
                value={form.environment}
                onChange={(e) => setForm({ ...form, environment: e.target.value })}
              >
                <option value="Laboratory 1">Laboratory 1</option>
                <option value="Staging Network">Staging Network</option>
                <option value="Corporate Lab">Corporate Lab</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">IP version</label>
              <select 
                className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs cursor-pointer outline-none"
                value={form.ipVersion}
                onChange={(e) => setForm({ ...form, ipVersion: e.target.value })}
              >
                <option value="IPv4">IPv4 Address Stack</option>
                <option value="IPv6">IPv6 Address Stack</option>
                <option value="Dual Stack">Dual Stack</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Research Objective</label>
            <input 
              type="text" 
              className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
              placeholder="E.g. NIST Compliance verification check"
              value={form.objective}
              onChange={(e) => setForm({ ...form, objective: e.target.value })}
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-colors border-none cursor-pointer mt-2"
          >
            Create Research Workspace
          </button>
        </form>
      </Dialog>

    </div>
  );
}

// Custom simple AlertTriangle SVG helper
function AlertTriangle(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}
