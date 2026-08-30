import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import { Search, ShieldAlert, Cpu, Network, FileText, X, ArrowRight, Play } from 'lucide-react';

export default function DashboardLayout({ stats, isDemoMode, onToggleDemoMode, userRole, setUserRole }) {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [commandSearch, setCommandSearch] = useState('');
  const [isTourDismissed, setIsTourDismissed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Workflow steps index maps
  const steps = [
    { path: '/dashboard/overview', step: 1, label: 'Operations Overview', desc: 'Observe active VPN tunnels statistics, alerts, and live system log updates.', next: '/dashboard/projects', nextLabel: 'Create Project' },
    { path: '/dashboard/projects', step: 2, label: 'Create Workspace Project', desc: 'Create a compliance research space to segment VPN simulation configurations.', next: '/dashboard/testbeds', nextLabel: 'Setup VPN Testbed' },
    { path: '/dashboard/testbeds', step: 3, label: 'Configure VPN & IPsec parameters', desc: 'Tune encapsulation modes, DH groups, perfect forward secrecy (PFS), and key lifetimes.', next: '/dashboard/captures', nextLabel: 'Ingest PCAP Trace' },
    { path: '/dashboard/captures', step: 4, label: 'Ingest & Parse PCAP Frames', desc: 'Ingest raw trace packets, extract headers, and review SPI/sequence parameters.', next: '/dashboard/ai-analysis', nextLabel: 'Run AI Classifier' },
    { path: '/dashboard/ai-analysis', step: 5, label: 'Neural AI Traffic Classification', desc: 'Run Bi-LSTM classifiers to identify timing packet application distributions.', next: '/dashboard/security', nextLabel: 'Compliance Assessment' },
    { path: '/dashboard/security', step: 6, label: 'Verify NIST Compliance safety', desc: 'Audit configurations and generate Safety Scores against NIST SP 800-77 standards.', next: '/dashboard/threat-matrix', nextLabel: 'Crosscheck Threats' },
    { path: '/dashboard/threat-matrix', step: 7, label: 'Analyze MITRE Threat Matrix', desc: 'Cross-check key-downgrade and side-channel vulnerability mitigation rules.', next: '/dashboard/reports', nextLabel: 'Compile Audit Report' },
    { path: '/dashboard/reports', step: 8, label: 'Generate & Export Reports', desc: 'Compile executive profiles and technical appendix reports with version control.', next: '/dashboard/settings', nextLabel: 'Operator Settings' },
    { path: '/dashboard/settings', step: 9, label: 'Operator Security controls', desc: 'Generate REST API keys and configure multi-factor authenticator app controls.', next: '', nextLabel: '' }
  ];

  const currentStep = steps.find(s => location.pathname.startsWith(s.path)) || steps[0];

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
        
        {/* Collapsible Guided Workflow Assistant Banner */}
        {!isTourDismissed && (
          <div className="mt-16 bg-bgSecondary border-b border-borderColor px-6 py-3.5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all animate-fade-in z-20">
            <div className="flex flex-col gap-1 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="bg-accentColor/10 text-accentColor border border-accentColor/30 rounded px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider">
                  Step {currentStep.step} of 9: Demonstration Tour
                </span>
                <span className="text-xs font-bold text-textPrimary">{currentStep.label}</span>
              </div>
              <p className="text-[11px] text-textSecondary leading-normal">{currentStep.desc}</p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button 
                onClick={() => setIsTourDismissed(true)}
                className="text-[10px] text-textSecondary hover:text-textPrimary transition-all bg-transparent border-none cursor-pointer"
              >
                Hide Tour Guide
              </button>
              {currentStep.next && (
                <Link 
                  to={currentStep.next}
                  className="flex items-center gap-1.5 py-1.5 px-3.5 bg-accentColor text-white text-[11px] font-bold rounded-lg hover:bg-violet-600 transition-all border-none cursor-pointer shadow-[0_0_8px_rgba(99,102,241,0.2)] text-center no-underline"
                >
                  <span>{currentStep.nextLabel}</span>
                  <ArrowRight size={12} />
                </Link>
              )}
            </div>
          </div>
        )}
        
        {/* Scrollable page body */}
        <main className={`flex-1 ${isTourDismissed ? 'mt-16' : 'mt-0'} pb-16 overflow-y-auto`}>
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
