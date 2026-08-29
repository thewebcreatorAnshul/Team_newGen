import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import { Search, ShieldAlert, Cpu, Network, FileText, X } from 'lucide-react';

export default function DashboardLayout({ stats, isDemoMode, onToggleDemoMode, userRole, setUserRole }) {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [commandSearch, setCommandSearch] = useState('');
  const navigate = useNavigate();

  // Handle Ctrl+K shortcut key to open command palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const commands = [
    { label: 'Navigate: Overview', action: () => navigate('/dashboard/overview'), icon: ShieldAlert },
    { label: 'Navigate: Projects', action: () => navigate('/dashboard/projects'), icon: Network },
    { label: 'Navigate: VPN Testbed Configurator', action: () => navigate('/dashboard/testbeds'), icon: Cpu },
    { label: 'Navigate: Packet capture Inspector', action: () => navigate('/dashboard/captures'), icon: Network },
    { label: 'Navigate: Security Auditing findings', action: () => navigate('/dashboard/security'), icon: FileText }
  ];

  const filteredCommands = commands.filter(c => 
    c.label.toLowerCase().includes(commandSearch.toLowerCase())
  );

  const handleCommandTrigger = (action) => {
    action();
    setIsCommandPaletteOpen(false);
    setCommandSearch('');
  };

  return (
    <div className="min-h-screen bg-bgPrimary text-textPrimary flex">
      {/* Responsive Collapsible Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} userRole={userRole} />

      {/* Backdrop overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden animate-fade-in"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Workspace */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen relative w-full overflow-x-hidden">
        <TopNav 
          stats={stats} 
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          isDemoMode={isDemoMode}
          onToggleDemoMode={onToggleDemoMode}
          userRole={userRole}
          setUserRole={setUserRole}
        />
        
        {/* Scrollable page body */}
        <main className="flex-1 mt-16 pb-16 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Reusable Command Palette Dialog overlay */}
      {isCommandPaletteOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-start pt-[15vh] z-50 p-4"
          onClick={() => setIsCommandPaletteOpen(false)}
        >
          <div 
            className="w-full max-w-xl bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Input Search header */}
            <div className="flex items-center gap-2.5 p-4 border-b border-borderColor">
              <Search size={16} className="text-textSecondary" />
              <input 
                type="text"
                placeholder="Type a dashboard command or path..."
                className="bg-transparent border-none outline-none text-textPrimary text-sm focus:ring-0 w-full"
                value={commandSearch}
                onChange={(e) => setCommandSearch(e.target.value)}
                autoFocus
              />
              <button 
                onClick={() => setIsCommandPaletteOpen(false)}
                className="p-1 text-textSecondary hover:text-textPrimary bg-bgTertiary border border-borderColor rounded-md transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Commands list */}
            <div className="p-2 max-h-[300px] overflow-y-auto flex flex-col gap-0.5">
              {filteredCommands.map((c, idx) => (
                <button
                  key={idx}
                  onClick={() => handleCommandTrigger(c.action)}
                  className="w-full p-2.5 hover:bg-bgTertiary text-left text-xs font-semibold rounded-md flex items-center gap-3 text-textSecondary hover:text-textPrimary transition-colors cursor-pointer border-none bg-transparent"
                >
                  <c.icon size={14} className="text-accentColor" />
                  <span>{c.label}</span>
                </button>
              ))}
              {filteredCommands.length === 0 && (
                <div className="text-center py-6 text-xs text-textSecondary">No platform commands resolved.</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
