import React from 'react';
import { 
  LayoutDashboard, 
  Sliders, 
  Network, 
  Cpu, 
  ShieldAlert, 
  FileText, 
  Terminal as TerminalIcon 
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, packetRate, activeTunnelsCount }) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'testbed', label: 'Testbed Configurator', icon: Sliders },
    { id: 'inspector', label: 'Trace Inspector', icon: Network },
    { id: 'ai', label: 'AI Analytics', icon: Cpu },
    { id: 'auditor', label: 'Security Auditor', icon: ShieldAlert },
    { id: 'reports', label: 'Reports & Risk', icon: FileText },
    { id: 'terminal', label: 'Retro Terminal', icon: TerminalIcon },
  ];

  return (
    <header className="flex flex-col md:flex-row justify-between items-center p-4 md:px-8 bg-bgSecondary/85 backdrop-blur-md border-b border-borderColor sticky top-0 z-50 gap-4 md:gap-0">
      <a href="#" className="flex items-center gap-3 font-bold text-xl text-textPrimary no-underline" onClick={() => setActiveTab('overview')}>
        <Network size={24} className="text-successColor" />
        <span>VPN.AI</span>
        <span className="text-xs px-1.5 py-0.5 rounded bg-bgTertiary border border-borderColor text-textSecondary font-medium">TESTBED v1.0.0</span>
      </a>

      <nav className="flex flex-wrap justify-center gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              className={`flex items-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 border cursor-pointer ${
                isActive 
                  ? 'text-textPrimary bg-accentColor/15 border-accentColor/40' 
                  : 'text-textSecondary hover:text-textPrimary hover:bg-bgTertiary border-transparent bg-transparent'
              }`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end text-xs text-textSecondary">
          <span>Tunnels: <strong className="text-textPrimary">{activeTunnelsCount}</strong></span>
          <span>Capture Rate: <strong className="text-textPrimary">{packetRate} p/s</strong></span>
        </div>
        <div className="flex items-center gap-2 py-1 px-3 rounded-full bg-successColor/10 border border-successColor/30 text-xs font-semibold text-successColor">
          <div className="w-2 h-2 rounded-full bg-successColor shadow-[0_0_8px_rgba(16,185,129,0.8)] glow-dot"></div>
          <span>MONITORING ACTIVE</span>
        </div>
      </div>
    </header>
  );
}
