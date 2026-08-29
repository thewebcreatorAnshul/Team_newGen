import React, { useState } from 'react';
import { Search, Bell, Shield, ChevronDown, User, ShieldAlert, Cpu, Server, Menu, ToggleLeft, ToggleRight } from 'lucide-react';
import Breadcrumbs from './Breadcrumbs';

export default function TopNav({ stats, onOpenCommandPalette, onToggleSidebar, isDemoMode, onToggleDemoMode, userRole, setUserRole }) {
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [environment, setEnvironment] = useState('Lab 1 (Default)');

  const mockNotifications = [
    { id: 1, text: 'AI Model output finished for Tunnel 1', time: '2m ago', icon: Cpu, color: 'text-accentColor' },
    { id: 2, text: 'Vulnerable CBC cipher suite detected', time: '10m ago', icon: ShieldAlert, color: 'text-warningColor' },
    { id: 3, text: 'Trace PCAP backup successfully exported', time: '1h ago', icon: Shield, color: 'text-successColor' }
  ];

  return (
    <header className="h-16 bg-bgSecondary border-b border-borderColor px-4 md:px-6 flex justify-between items-center fixed top-0 left-0 md:left-64 right-0 z-20">
      {/* Menu Hamburger & Dynamic breadcrumbs */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar menu"
          className="p-2 md:hidden text-textSecondary hover:text-textPrimary bg-bgTertiary border border-borderColor rounded-lg transition-colors cursor-pointer"
        >
          <Menu size={16} />
        </button>
        <div className="hidden sm:block">
          <Breadcrumbs />
        </div>
      </div>

      {/* Tools, selectors, and profile triggers */}
      <div className="flex items-center gap-2.5 md:gap-4">
        
        {/* DEMO ENVIRONMENT Badge */}
        {isDemoMode && (
          <div className="animate-pulse flex items-center gap-1 bg-rose-500/10 border border-rose-500/30 text-rose-400 py-1 px-2.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wider font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            <span>DEMO ENVIRONMENT</span>
          </div>
        )}

        {/* Demo Mode Toggle Switch */}
        <button
          onClick={onToggleDemoMode}
          className="flex items-center gap-1.5 py-1 px-2.5 border border-borderColor rounded-lg bg-bgTertiary text-[10px] font-bold text-textPrimary hover:bg-bgSecondary transition-colors cursor-pointer"
          title="Toggle sandbox demo dataset"
        >
          {isDemoMode ? (
            <>
              <ToggleRight size={16} className="text-successColor" />
              <span>Demo Mode ON</span>
            </>
          ) : (
            <>
              <ToggleLeft size={16} className="text-textSecondary" />
              <span>Demo Mode OFF</span>
            </>
          )}
        </button>

        {/* Role Selector dropdown */}
        <div className="flex items-center gap-1.5 py-1 px-2 border border-borderColor rounded-lg bg-bgTertiary text-[10px] font-bold text-textPrimary relative">
          <select 
            value={userRole}
            onChange={(e) => {
              setUserRole(e.target.value);
              localStorage.setItem('cs_role', e.target.value);
            }}
            className="bg-transparent border-none outline-none text-textPrimary text-[10px] font-bold cursor-pointer pr-4 focus:ring-0 focus:ring-offset-0"
          >
            <option value="Guest">Guest</option>
            <option value="Member">Member</option>
            <option value="Analyst">Analyst</option>
            <option value="Researcher">Researcher</option>
            <option value="Security Auditor">Auditor</option>
            <option value="Organization Admin">Org Admin</option>
            <option value="System Admin">Sys Admin</option>
            <option value="Super Admin">Super Admin</option>
          </select>
        </div>

        {/* Environment Selector dropdown */}
        <div className="flex items-center gap-1.5 py-1 px-2 border border-borderColor rounded-lg bg-bgTertiary text-[10px] font-bold text-textPrimary relative">
          <Server size={12} className="text-accentColor shrink-0" />
          <select 
            value={environment}
            onChange={(e) => setEnvironment(e.target.value)}
            className="bg-transparent border-none outline-none text-textPrimary text-[10px] font-bold cursor-pointer pr-4 focus:ring-0 focus:ring-offset-0"
          >
            <option value="Lab 1 (Default)">Lab 1 (Default)</option>
            <option value="Staging Gateway">Staging Gateway</option>
            <option value="Corporate VPN">Corporate VPN</option>
          </select>
        </div>

        {/* Command Palette search trigger */}
        <button 
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2 py-1.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-xs text-textSecondary hover:text-textPrimary transition-all cursor-pointer"
        >
          <Search size={14} />
          <span className="hidden lg:inline">Quick Search...</span>
          <kbd className="hidden lg:inline-block bg-bgSecondary py-0.5 px-1.5 border border-borderColor rounded text-[10px] font-mono">⌘K</kbd>
        </button>

        {/* Alerts panel icon */}
        <div className="relative">
          <button 
            onClick={() => setShowNotificationMenu(!showNotificationMenu)}
            className="p-2 text-textSecondary hover:text-textPrimary bg-bgTertiary border border-borderColor rounded-lg transition-colors cursor-pointer relative"
          >
            <Bell size={15} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accentColor shadow-[0_0_6px_rgba(99,102,241,0.8)] animate-pulse"></span>
          </button>

          {showNotificationMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-bgSecondary border border-borderColor rounded-lg p-2 shadow-2xl z-50">
              <span className="text-[10px] uppercase text-textSecondary font-bold p-2 block border-b border-borderColor">Recent Security Alerts</span>
              <div className="flex flex-col gap-1 mt-1">
                {mockNotifications.map(item => (
                  <div key={item.id} className="p-2 hover:bg-bgTertiary rounded-md flex gap-3 items-start cursor-pointer transition-colors">
                    <item.icon size={15} className={`mt-0.5 shrink-0 ${item.color}`} />
                    <div className="flex flex-col">
                      <span className="text-xs text-textPrimary leading-snug">{item.text}</span>
                      <span className="text-[10px] text-textSecondary/60 mt-0.5">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Operator User dropdown */}
        <div className="relative">
          <button 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 py-1 px-2 border border-borderColor rounded-lg bg-bgTertiary text-xs font-semibold text-textPrimary hover:bg-bgSecondary transition-colors cursor-pointer"
          >
            <div className="w-6 h-6 rounded-full bg-accentColor/25 flex items-center justify-center text-accentColor">
              <User size={13} />
            </div>
            <span className="hidden md:inline">SecOperator</span>
            <ChevronDown size={12} className="text-textSecondary" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-bgSecondary border border-borderColor rounded-lg p-2 shadow-2xl z-50">
              <span className="text-[10px] uppercase text-textSecondary font-bold p-2 block border-b border-borderColor">Operator Session</span>
              <div className="flex flex-col gap-1 mt-1">
                <a href="#/dashboard/settings" className="p-2 hover:bg-bgTertiary rounded-md text-xs text-textPrimary block">Profile settings</a>
                <a href="#/dashboard/settings" className="p-2 hover:bg-bgTertiary rounded-md text-xs text-textPrimary block">API Keys Manager</a>
                <a href="#/login" className="p-2 hover:bg-red-500/10 rounded-md text-xs text-dangerColor block border-t border-borderColor mt-1">Disconnect</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
