import React, { useState } from 'react';
import { Settings as SettingsIcon, User, Shield, Key, Bell, Save, Trash2, Plus } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [profileForm, setProfileForm] = useState({ name: 'SecOperator Alpha', email: 'operator@cipherscope.lan' });
  const [securityForm, setSecurityForm] = useState({ defaultDh: '19', autoPfs: true, minKeyLength: '256' });
  const [apiKeys, setApiKeys] = useState([
    { id: 'api-1', label: 'Laboratory Ingestion Token', token: 'cs_live_4f8c92a10b98f219...', date: '2026-08-20' }
  ]);
  const [savedMessage, setSavedMessage] = useState('');

  const triggerSave = (e) => {
    e.preventDefault();
    setSavedMessage('Settings successfully flushed to environmental configurations.');
    setTimeout(() => setSavedMessage(''), 2500);
  };

  const handleCreateApiKey = () => {
    const key = {
      id: `api-${apiKeys.length + 1}`,
      label: 'Staging Gateway auditor',
      token: `cs_live_${Math.random().toString(36).substring(2, 10)}${Math.random().toString(36).substring(2, 10)}...`,
      date: new Date().toISOString().split('T')[0]
    };
    setApiKeys([...apiKeys, key]);
  };

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">Operator Settings</h1>
          <p className="text-textSecondary text-sm">Configure system parameters, API bindings, and notification triggers.</p>
        </div>
        {savedMessage && (
          <span className="text-xs text-successColor font-bold animate-pulse">{savedMessage}</span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation Tabs list */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-4 flex flex-col gap-1.5 h-fit">
          {[
            { id: 'profile', label: 'Operator Profile', icon: User },
            { id: 'security', label: 'Cryptographic Policies', icon: Shield },
            { id: 'api', label: 'API Integrations', icon: Key },
            { id: 'notifications', label: 'Notification Alerts', icon: Bell }
          ].map(tab => (
            <button
              key={tab.id}
              className={`flex items-center gap-3 py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer border transition-all ${
                activeTab === tab.id 
                  ? 'bg-accentColor/10 border-accentColor/25 text-textPrimary' 
                  : 'bg-transparent border-transparent text-textSecondary hover:text-textPrimary hover:bg-bgTertiary'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={14} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Tabs area */}
        <div className="lg:col-span-3 bg-bgSecondary border border-borderColor rounded-xl p-6">
          {activeTab === 'profile' && (
            <form onSubmit={triggerSave} className="flex flex-col gap-5">
              <h3 className="font-bold text-sm text-textPrimary border-b border-borderColor pb-3 mb-2 flex items-center gap-2">
                <User size={15} className="text-accentColor" />
                <span>Operator Profile Configurations</span>
              </h3>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Operator Name</label>
                <input 
                  type="text" 
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full max-w-md py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Secure Email Address</label>
                <input 
                  type="email" 
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full max-w-md py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors"
                />
              </div>

              <button 
                type="submit" 
                className="w-fit flex items-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all border-none cursor-pointer mt-2"
              >
                <Save size={12} />
                <span>Save Profile Settings</span>
              </button>
            </form>
          )}

          {activeTab === 'security' && (
            <form onSubmit={triggerSave} className="flex flex-col gap-5">
              <h3 className="font-bold text-sm text-textPrimary border-b border-borderColor pb-3 mb-2 flex items-center gap-2">
                <Shield size={15} className="text-successColor" />
                <span>Cryptographic Audit Rules</span>
              </h3>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Minimum Key Agreement (DH Group)</label>
                <select 
                  value={securityForm.defaultDh}
                  onChange={(e) => setSecurityForm({ ...securityForm, defaultDh: e.target.value })}
                  className="w-full max-w-md py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors cursor-pointer"
                >
                  <option value="19">Group 19 (ECDH Baseline)</option>
                  <option value="14">Group 14 (MODP 2048-bit minimum)</option>
                  <option value="5">Group 5 (MODP 1536-bit legacy)</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Minimum Encryption Cipher Key Length</label>
                <select 
                  value={securityForm.minKeyLength}
                  onChange={(e) => setSecurityForm({ ...securityForm, minKeyLength: e.target.value })}
                  className="w-full max-w-md py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors cursor-pointer"
                >
                  <option value="256">256 bits (AES-256 baseline)</option>
                  <option value="128">128 bits (AES-128 minimum)</option>
                </select>
              </div>

              <div className="flex items-center gap-3 mt-2">
                <input 
                  type="checkbox" 
                  id="autopfs" 
                  checked={securityForm.autoPfs} 
                  onChange={(e) => setSecurityForm({ ...securityForm, autoPfs: e.target.checked })}
                  className="w-4 h-4 rounded border-borderColor text-accentColor bg-bgTertiary focus:ring-0 focus:ring-offset-0 cursor-pointer"
                />
                <label htmlFor="autopfs" className="text-xs text-textPrimary cursor-pointer">
                  Require Perfect Forward Secrecy (PFS) in Phase 2 audits
                </label>
              </div>

              <button 
                type="submit" 
                className="w-fit flex items-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all border-none cursor-pointer mt-2"
              >
                <Save size={12} />
                <span>Save Policy Settings</span>
              </button>
            </form>
          )}

          {activeTab === 'api' && (
            <div className="flex flex-col gap-5">
              <div className="flex justify-between items-center border-b border-borderColor pb-3 mb-2">
                <h3 className="font-bold text-sm text-textPrimary flex items-center gap-2">
                  <Key size={15} className="text-warningColor" />
                  <span>Secure API Credentials</span>
                </h3>
                <button 
                  onClick={handleCreateApiKey}
                  className="flex items-center gap-1.5 py-1 px-3 border border-borderColor bg-bgTertiary text-[10px] font-bold text-textPrimary hover:bg-bgSecondary rounded-lg transition-colors cursor-pointer"
                >
                  <Plus size={11} />
                  <span>Generate Token</span>
                </button>
              </div>

              <p className="text-xs text-textSecondary leading-relaxed">
                Connect external packet capture collectors or automated network firewalls to the CipherScope Audit APIs.
              </p>

              <div className="flex flex-col gap-3">
                {apiKeys.map(key => (
                  <div key={key.id} className="p-4 bg-bgTertiary border border-borderColor rounded-lg flex justify-between items-center flex-wrap gap-3 font-mono text-xs">
                    <div>
                      <strong className="text-textPrimary font-sans block mb-0.5">{key.label}</strong>
                      <span className="text-textSecondary/60">{key.token}</span>
                    </div>
                    <div className="flex gap-2 items-center">
                      <span className="text-[10px] text-textSecondary/50 font-sans">Created {key.date}</span>
                      <button 
                        onClick={() => setApiKeys(apiKeys.filter(x => x.id !== key.id))}
                        className="p-1 text-textSecondary hover:text-dangerColor transition-colors cursor-pointer bg-bgSecondary border border-borderColor rounded"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <form onSubmit={triggerSave} className="flex flex-col gap-5">
              <h3 className="font-bold text-sm text-textPrimary border-b border-borderColor pb-3 mb-2 flex items-center gap-2">
                <Bell size={15} className="text-accentColor" />
                <span>Operator Notification Controls</span>
              </h3>

              <div className="flex flex-col gap-3 text-xs text-textPrimary">
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="n-1" defaultChecked className="w-4 h-4 rounded border-borderColor text-accentColor bg-bgTertiary focus:ring-0 focus:ring-offset-0 cursor-pointer" />
                  <label htmlFor="n-1" className="cursor-pointer">Notify on critical cryptographic findings</label>
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="n-2" defaultChecked className="w-4 h-4 rounded border-borderColor text-accentColor bg-bgTertiary focus:ring-0 focus:ring-offset-0 cursor-pointer" />
                  <label htmlFor="n-2" className="cursor-pointer">Notify on complete PCAP dataset uploads</label>
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="n-3" className="w-4 h-4 rounded border-borderColor text-accentColor bg-bgTertiary focus:ring-0 focus:ring-offset-0 cursor-pointer" />
                  <label htmlFor="n-3" className="cursor-pointer">Notify on new classifier retrain metrics</label>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-fit flex items-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all border-none cursor-pointer mt-2"
              >
                <Save size={12} />
                <span>Save Notification Preferences</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
