import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  Settings as SettingsIcon, User, Shield, Key, Bell, Save, 
  Trash2, Plus, LogOut, CheckCircle, AlertTriangle, Eye, EyeOff 
} from 'lucide-react';
import Toast from '../../components/common/Toast';
import Dialog from '../../components/common/Dialog';

export default function Settings() {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  // Profile states
  const [profile, setProfile] = useState({
    name: 'Operator Alpha',
    email: 'operator@cipherscope.lan',
    organization: 'new gen research systems',
    role: 'Cryptographic Security Auditor'
  });

  // Password fields
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });

  // 2FA state
  const [twoFactor, setTwoFactor] = useState(true);

  // Active Sessions
  const activeSessions = [
    { ip: '192.168.1.100', device: 'Windows 11 / Chrome 120', location: 'Staging Lab node', current: true },
    { ip: '10.0.0.5', device: 'CLI daemon agent v2.1', location: 'Lab Gateway-1', current: false }
  ];

  // API keys states
  const [apiKeys, setApiKeys] = useState([
    { id: 'key-1', name: 'Lab-Ingest-Token', token: 'cs_live_4f8c92a10b...', permissions: 'Admin', lastUsed: '2026-08-29 23:10' }
  ]);
  const [newKeyForm, setNewKeyForm] = useState({ name: '', permissions: 'Read-only' });
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);

  // Notification toggles
  const [notifications, setNotifications] = useState({
    securityAlerts: true,
    analysisCompleted: true,
    reportGenerated: false,
    systemNotifications: true
  });

  // Theme & layout preferences
  const [preferences, setPreferences] = useState({
    theme: 'Dark Default',
    compactMode: false,
    widgetTestbed: true,
    widgetAI: true
  });

  const showToast = (msg, type = 'success') => {
    setToastMessage(msg);
    setToastType(type);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (!profile.name.trim() || !profile.email.trim()) {
      showToast('Name and Email are required.', 'error');
      return;
    }
    showToast('Profile settings updated successfully.', 'success');
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();
    if (!passwords.current || !passwords.new || !passwords.confirm) {
      showToast('All password fields are required.', 'error');
      return;
    }
    if (passwords.new !== passwords.confirm) {
      showToast('New passwords do not match.', 'error');
      return;
    }
    showToast('Master password updated successfully.', 'success');
    setPasswords({ current: '', new: '', confirm: '' });
  };

  const handleCreateApiKey = (e) => {
    e.preventDefault();
    if (!newKeyForm.name.trim()) return;
    const key = {
      id: `key-${Math.random().toString(16).substring(2, 5)}`,
      name: newKeyForm.name,
      token: `cs_live_${Math.random().toString(36).substring(2, 10)}...`,
      permissions: newKeyForm.permissions,
      lastUsed: 'Never'
    };
    setApiKeys([...apiKeys, key]);
    setIsApiKeyModalOpen(false);
    setNewKeyForm({ name: '', permissions: 'Read-only' });
    showToast('New API key generated successfully.', 'success');
  };

  return (
    <div className={`flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6 ${
      preferences.compactMode ? 'p-2 md:p-4 text-xs' : ''
    }`}>
      
      {/* Simulation sandbox warning banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">SANDBOX PREFERENCES CONFIGURATION</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            Setting configurations govern simulator outputs, UI layouts, and local trace collections. Actual firewall key rotations require physical terminal configuration keys.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">Operator Settings</h1>
          <p className="text-textSecondary text-sm">Configure system parameters, API bindings, and notification triggers.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Navigation settings tabs panel */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-4 flex flex-col gap-2 h-fit">
          {[
            { path: '/dashboard/settings', label: 'Operator Profile', icon: User },
            { path: '/dashboard/settings/security', label: 'Security & Sessions', icon: Shield },
            { path: '/dashboard/settings/api', label: 'API Integrations', icon: Key },
            { path: '/dashboard/settings/notifications', label: 'Notification Alerts', icon: Bell }
          ].map(tab => {
            const isActive = tab.path === '/dashboard/settings' 
              ? (path === '/dashboard/settings' || path === '/dashboard/settings/profile')
              : path.includes(tab.path.split('/').pop());
            return (
              <button
                key={tab.path}
                onClick={() => navigate(tab.path)}
                className={`flex items-center gap-3 py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer border transition-all ${
                  isActive 
                    ? 'bg-accentColor/10 border-accentColor/25 text-textPrimary' 
                    : 'bg-transparent border-transparent text-textSecondary hover:text-textPrimary hover:bg-bgTertiary'
                }`}
              >
                <tab.icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}

          <div className="border-t border-borderColor pt-3 mt-2 flex flex-col gap-2">
            {/* Theme, Compact mode and logout controls */}
            <div className="flex flex-col gap-1 text-[10px] text-textSecondary">
              <span className="font-bold uppercase tracking-wider block">Theme accents</span>
              <select 
                value={preferences.theme}
                onChange={(e) => setPreferences({ ...preferences, theme: e.target.value })}
                className="py-1 px-2 rounded bg-bgTertiary border border-borderColor text-textPrimary text-[10px] outline-none"
              >
                <option value="Dark Default">Dark Default</option>
                <option value="Console Emerald">Console Emerald</option>
                <option value="SaaS Slate">SaaS Slate</option>
              </select>
            </div>

            <label className="flex items-center gap-2 cursor-pointer text-[10px] text-textSecondary mt-1">
              <input 
                type="checkbox" 
                checked={preferences.compactMode}
                onChange={(e) => setPreferences({ ...preferences, compactMode: e.target.checked })}
                className="accent-accentColor"
              />
              <span>Enable Compact Mode</span>
            </label>

            <Link 
              to="/login"
              className="flex items-center gap-3 py-2 px-3 rounded-lg text-xs font-bold text-dangerColor hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all mt-2"
            >
              <LogOut size={14} />
              <span>Disconnect Session</span>
            </Link>
          </div>
        </div>

        {/* Content view based on route */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          {/* Profile settings route */}
          {(path === '/dashboard/settings' || path.includes('profile')) && (
            <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-5 animate-fade-in">
              <div className="border-b border-borderColor pb-3">
                <h3 className="font-bold text-sm text-textPrimary">Operator Profile Settings</h3>
              </div>
              <form onSubmit={handleProfileSave} className="flex flex-col gap-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Operator Name</label>
                    <input 
                      type="text" 
                      className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Organization</label>
                    <input 
                      type="text" 
                      className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
                      value={profile.organization}
                      onChange={(e) => setProfile({ ...profile, organization: e.target.value })}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Operational Role</label>
                    <input 
                      type="text" 
                      className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
                      value={profile.role}
                      onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-fit py-2.5 px-6 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-colors cursor-pointer border-none flex items-center gap-1.5 shadow-[0_0_12px_rgba(99,102,241,0.2)]"
                >
                  <Save size={14} />
                  <span>Save Profile</span>
                </button>
              </form>
            </div>
          )}

          {/* Security & Sessions settings route */}
          {path.includes('security') && (
            <div className="flex flex-col gap-6 animate-fade-in">
              {/* Change password */}
              <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-5">
                <div className="border-b border-borderColor pb-3">
                  <h3 className="font-bold text-sm text-textPrimary">Change Master Password</h3>
                </div>
                <form onSubmit={handlePasswordSave} className="flex flex-col gap-4 text-xs font-sans max-w-md">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Current Password</label>
                    <input 
                      type="password" 
                      className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
                      value={passwords.current}
                      onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">New Password</label>
                    <input 
                      type="password" 
                      className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
                      value={passwords.new}
                      onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Confirm New Password</label>
                    <input 
                      type="password" 
                      className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
                      value={passwords.confirm}
                      onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-fit py-2.5 px-6 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-colors cursor-pointer border-none flex items-center gap-1.5 shadow-[0_0_12px_rgba(99,102,241,0.2)]"
                  >
                    <Save size={14} />
                    <span>Update Password</span>
                  </button>
                </form>
              </div>

              {/* 2FA Toggle & active sessions */}
              <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-5">
                <div className="border-b border-borderColor pb-3 flex justify-between items-center">
                  <h3 className="font-bold text-sm text-textPrimary">Two-Factor Authentication (2FA)</h3>
                  <button 
                    onClick={() => {
                      setTwoFactor(!twoFactor);
                      showToast(twoFactor ? '2FA disabled.' : '2FA activated successfully.', 'success');
                    }}
                    className={`py-1 px-3 rounded text-[10px] font-bold border transition-colors cursor-pointer ${
                      twoFactor ? 'bg-successColor/10 border-successColor/20 text-successColor' : 'bg-gray-800 border-borderColor text-textSecondary'
                    }`}
                  >
                    {twoFactor ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
                <p className="text-xs text-textSecondary leading-relaxed">
                  Enhance operator workspace security. Authenticator app verification codes will be required during session handshakes.
                </p>
              </div>

              <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-4">
                <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">Active Authenticated Sessions</h3>
                <div className="flex flex-col gap-3 font-mono text-[10px] text-textSecondary">
                  {activeSessions.map((session, idx) => (
                    <div key={idx} className="p-3 bg-bgTertiary border border-borderColor rounded-lg flex justify-between items-center">
                      <div>
                        <strong className="text-textPrimary block mb-0.5">{session.device}</strong>
                        <span>IP: {session.ip} | Node: {session.location}</span>
                      </div>
                      {session.current && (
                        <span className="px-1.5 py-0.2 rounded bg-successColor/10 text-successColor border border-successColor/20 text-[9px] font-bold uppercase font-sans">
                          Current Session
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* API settings integrations route */}
          {path.includes('api') && (
            <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-5 animate-fade-in">
              <div className="border-b border-borderColor pb-3 flex justify-between items-center">
                <h3 className="font-bold text-sm text-textPrimary">API Integrations</h3>
                <button 
                  onClick={() => setIsApiKeyModalOpen(true)}
                  className="flex items-center justify-center gap-1.5 py-1 px-3 bg-accentColor text-white rounded text-[10px] font-bold cursor-pointer border-none"
                >
                  <Plus size={11} />
                  <span>Generate Key</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-bgTertiary text-textSecondary border-b border-borderColor font-sans">
                      <th className="py-2 px-3">Key Name</th>
                      <th className="py-2 px-3">Token</th>
                      <th className="py-2 px-3">Permissions</th>
                      <th className="py-2 px-3">Last Used</th>
                      <th className="py-2 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-textPrimary font-mono text-[10px]">
                    {apiKeys.map(k => (
                      <tr key={k.id} className="border-b border-borderColor/40 hover:bg-bgTertiary/30 transition-colors">
                        <td className="py-2 px-3 font-sans font-semibold">{k.name}</td>
                        <td className="py-2 px-3">{k.token}</td>
                        <td className="py-2 px-3 font-sans">{k.permissions}</td>
                        <td className="py-2 px-3">{k.lastUsed}</td>
                        <td className="py-2 px-3 text-right font-sans">
                          <button 
                            onClick={() => {
                              setApiKeys(apiKeys.filter(x => x.id !== k.id));
                              showToast('API Key revoked successfully.', 'success');
                            }}
                            className="p-1 text-textSecondary hover:text-dangerColor bg-bgTertiary border border-borderColor rounded transition-colors cursor-pointer"
                            title="Revoke Key"
                          >
                            <Trash2 size={11} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Notifications settings route */}
          {path.includes('notifications') && (
            <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-5 animate-fade-in">
              <div className="border-b border-borderColor pb-3">
                <h3 className="font-bold text-sm text-textPrimary">Notification Alert Triggers</h3>
              </div>
              <div className="flex flex-col gap-4 text-xs text-textSecondary">
                {[
                  { key: 'securityAlerts', label: 'Security compliance alerts', desc: 'Notify immediately when vulnerable cipher elements or MODP DH groups are detected.' },
                  { key: 'analysisCompleted', label: 'Analysis completion audits', desc: 'Trigger alert logs when AI pipeline classifier inference models finish scans.' },
                  { key: 'reportGenerated', label: 'Report generation notifications', desc: 'Log message alerts when PDF executive audit documents are generated.' },
                  { key: 'systemNotifications', label: 'System diagnostic parameters', desc: 'Notify on general laboratory environment and simulator status updates.' }
                ].map(item => (
                  <div key={item.key} className="flex justify-between items-start gap-4 border-b border-borderColor/30 pb-3 last:border-none last:pb-0">
                    <div>
                      <strong className="text-textPrimary block mb-0.5">{item.label}</strong>
                      <span className="text-[11px] leading-relaxed text-textSecondary">{item.desc}</span>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={notifications[item.key]}
                      onChange={(e) => {
                        setNotifications({ ...notifications, [item.key]: e.target.checked });
                        showToast('Notification settings synced.', 'success');
                      }}
                      className="w-4 h-4 rounded border-borderColor text-accentColor bg-bgTertiary cursor-pointer mt-1"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* API Key Wizard modal */}
      <Dialog isOpen={isApiKeyModalOpen} onClose={() => setIsApiKeyModalOpen(false)} title="Generate API Key">
        <form onSubmit={handleCreateApiKey} className="flex flex-col gap-4 text-xs font-sans">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Key Label Name</label>
            <input 
              type="text" 
              className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
              placeholder="e.g. Jenkins-Auditor-Hook"
              value={newKeyForm.name}
              onChange={(e) => setNewKeyForm({ ...newKeyForm, name: e.target.value })}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Access Scope Permissions</label>
            <select 
              className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none cursor-pointer"
              value={newKeyForm.permissions}
              onChange={(e) => setNewKeyForm({ ...newKeyForm, permissions: e.target.value })}
            >
              <option value="Read-only">Read-only (Query logs, download reports)</option>
              <option value="Admin">Full Administration (Configure testbeds, retrain models)</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="w-full py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-colors border-none cursor-pointer mt-2"
          >
            Generate Integration Token
          </button>
        </form>
      </Dialog>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <Toast 
          message={toastMessage} 
          type={toastType} 
          onClose={() => setToastMessage('')} 
        />
      )}

    </div>
  );
}
