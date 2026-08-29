import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, FolderKanban, Sliders, Network, Cpu, 
  ShieldAlert, Grid3X3, FileText, Database, Brain, Settings, LogOut, User, Activity, Terminal, X
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
  const items = [
    { path: '/dashboard/overview', label: 'Overview', icon: LayoutDashboard },
    { path: '/dashboard/command-center', label: 'Command Center', icon: Terminal },
    { path: '/dashboard/projects', label: 'Projects', icon: FolderKanban },
    { path: '/dashboard/testbeds', label: 'VPN Testbeds', icon: Sliders },
    { path: '/dashboard/captures', label: 'Traffic Captures', icon: Network },
    { path: '/dashboard/ai-analysis', label: 'AI Analysis', icon: Cpu },
    { path: '/dashboard/security', label: 'Security Assessment', icon: ShieldAlert },
    { path: '/dashboard/threat-matrix', label: 'Threat Matrix', icon: Grid3X3 },
    { path: '/dashboard/reports', label: 'Reports', icon: FileText },
    { path: '/dashboard/datasets', label: 'Datasets', icon: Database },
    { path: '/dashboard/models', label: 'AI Models', icon: Brain },
    { path: '/dashboard/settings', label: 'Settings', icon: Settings }
  ];

  return (
    <aside className={`w-64 h-screen bg-bgSecondary border-r border-borderColor flex flex-col fixed left-0 top-0 z-40 transition-transform duration-300 md:translate-x-0 ${
      isOpen ? 'translate-x-0' : '-translate-x-full'
    }`}>
      {/* Brand Header */}
      <div className="p-5 border-b border-borderColor flex justify-between items-center gap-1">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <ShieldAlert size={22} className="text-accentColor" />
            <span className="font-bold text-lg text-textPrimary tracking-tight">CipherScope</span>
          </div>
          <div className="text-[10px] text-textSecondary uppercase tracking-widest font-semibold flex justify-between gap-1">
            <span>VPN Analysis Suite</span>
            <span className="text-accentColor font-bold">new gen</span>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-1 md:hidden text-textSecondary hover:text-textPrimary bg-bgTertiary border border-borderColor rounded-md transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Navigation menu */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-1">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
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

      {/* Sidebar bottom panel: System Status & User Profile */}
      <div className="p-4 border-t border-borderColor flex flex-col gap-3.5 bg-bgTertiary/30">
        {/* System Status */}
        <div className="flex flex-col gap-1">
          <span className="text-[9px] uppercase tracking-wider text-textSecondary/50 font-bold block">System Status</span>
          <div className="flex items-center justify-between text-[10px] text-textSecondary leading-none">
            <span className="flex items-center gap-1.5 font-semibold">
              <Activity size={12} className="text-successColor" />
              <span>Simulated Lab Node</span>
            </span>
            <span className="text-[9px] px-1 py-0.2 rounded bg-successColor/10 text-successColor border border-successColor/20 font-bold uppercase">Online</span>
          </div>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2.5 border-t border-borderColor pt-3">
          <div className="w-8 h-8 rounded-full bg-accentColor/20 flex items-center justify-center text-accentColor font-bold text-xs">
            OP
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-bold text-textPrimary truncate">Operator Alpha</span>
            <span className="text-[10px] text-textSecondary/70 truncate">operator@cipherscope.lan</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
