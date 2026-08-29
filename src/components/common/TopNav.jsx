import React, { useState } from 'react';
import { Search, Bell, Shield, ChevronDown, User, ShieldAlert, Cpu } from 'lucide-react';
import Breadcrumbs from './Breadcrumbs';

export default function TopNav({ stats, onOpenCommandPalette }) {
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const mockNotifications = [
    { id: 1, text: 'AI Model output finished for Tunnel 1', time: '2m ago', icon: Cpu, color: 'text-accentColor' },
    { id: 2, text: 'Vulnerable CBC cipher suite detected', time: '10m ago', icon: ShieldAlert, color: 'text-warningColor' },
    { id: 3, text: 'Trace PCAP backup successfully exported', time: '1h ago', icon: Shield, color: 'text-successColor' }
  ];

  return (
    <header className="h-16 bg-bgSecondary border-b border-borderColor px-6 flex justify-between items-center fixed top-0 left-64 right-0 z-20">
      {/* Breadcrumbs Left Section */}
      <div className="flex items-center gap-4">
        <Breadcrumbs />
      </div>

      {/* Tools / Profile Right Section */}
      <div className="flex items-center gap-5">
        {/* Search Command Palette Trigger */}
        <button 
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2 py-1.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-xs text-textSecondary hover:text-textPrimary transition-all cursor-pointer"
        >
          <Search size={14} />
          <span>Quick Command...</span>
          <kbd className="bg-bgSecondary py-0.5 px-1.5 border border-borderColor rounded text-[10px] font-mono">⌘K</kbd>
        </button>

        {/* Notifications Icon Button */}
        <div className="relative">
          <button 
            onClick={() => setShowNotificationMenu(!showNotificationMenu)}
            className="p-2 text-textSecondary hover:text-textPrimary bg-bgTertiary border border-borderColor rounded-lg transition-colors cursor-pointer relative"
          >
            <Bell size={15} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accentColor shadow-[0_0_6px_rgba(99,102,241,0.8)]"></span>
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

        {/* User Profile dropdown menu */}
        <div className="relative">
          <button 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 py-1 px-2 border border-borderColor rounded-lg bg-bgTertiary text-xs font-semibold text-textPrimary hover:bg-bgSecondary transition-colors cursor-pointer"
          >
            <div className="w-6 h-6 rounded-full bg-accentColor/25 flex items-center justify-center text-accentColor">
              <User size={13} />
            </div>
            <span>SecOperator</span>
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
