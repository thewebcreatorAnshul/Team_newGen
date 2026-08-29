import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, FolderKanban, Sliders, Radio, Network, 
  Cpu, Database, Brain, ShieldAlert, Grid3X3, FileText, Settings, LogOut
} from 'lucide-react';

export default function Sidebar() {
  const sections = [
    {
      title: 'Core Operations',
      items: [
        { path: '/dashboard/overview', label: 'Overview', icon: LayoutDashboard },
        { path: '/dashboard/projects', label: 'Projects', icon: FolderKanban }
      ]
    },
    {
      title: 'Simulation Lab',
      items: [
        { path: '/dashboard/testbeds', label: 'VPN Testbeds', icon: Sliders },
        { path: '/dashboard/traffic', label: 'Traffic Injection', icon: Radio },
        { path: '/dashboard/captures', label: 'Packet Captures', icon: Network }
      ]
    },
    {
      title: 'AI Intelligence',
      items: [
        { path: '/dashboard/ai-analysis', label: 'AI Analyzer', icon: Cpu },
        { path: '/dashboard/datasets', label: 'PCAP Datasets', icon: Database },
        { path: '/dashboard/models', label: 'Classifier Models', icon: Brain }
      ]
    },
    {
      title: 'Audits & Reports',
      items: [
        { path: '/dashboard/security', label: 'Security Auditor', icon: ShieldAlert },
        { path: '/dashboard/threat-matrix', label: 'Threat Matrix', icon: Grid3X3 },
        { path: '/dashboard/reports', label: 'Audit Reports', icon: FileText }
      ]
    },
    {
      title: 'System',
      items: [
        { path: '/dashboard/settings', label: 'Settings', icon: Settings },
        { path: '/login', label: 'Log Out', icon: LogOut }
      ]
    }
  ];

  return (
    <aside className="w-64 h-screen bg-bgSecondary border-r border-borderColor flex flex-col fixed left-0 top-0 z-30">
      {/* Brand Logo Header */}
      <div className="p-5 border-b border-borderColor flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <ShieldAlert size={22} className="text-accentColor" />
          <span className="font-bold text-lg text-textPrimary tracking-tight">CipherScope</span>
        </div>
        <div className="flex justify-between items-center text-[10px] text-textSecondary uppercase tracking-widest font-semibold">
          <span>VPN Assessment</span>
          <span className="text-accentColor font-bold">new gen</span>
        </div>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        {sections.map((section, idx) => (
          <div key={idx} className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-wider text-textSecondary/50 font-bold px-3 mb-1 block">
              {section.title}
            </span>
            {section.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => 
                  `flex items-center gap-3 py-2 px-3 rounded-lg text-xs font-semibold transition-all border ${
                    isActive 
                      ? 'bg-accentColor/10 border-accentColor/25 text-textPrimary' 
                      : 'border-transparent text-textSecondary hover:text-textPrimary hover:bg-bgTertiary'
                  }`
                }
              >
                <item.icon size={15} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      {/* Platform Version Footer */}
      <div className="p-4 border-t border-borderColor text-center text-[10px] text-textSecondary/40 font-mono">
        CipherScope Platform v1.2.0
      </div>
    </aside>
  );
}
