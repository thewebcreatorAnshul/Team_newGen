import React from 'react';
import { Settings, Play, Radio } from 'lucide-react';

export default function TestbedConfigurator({ config, setConfig, onAddPackets, setActiveTab }) {
  const handleConfigChange = (field, value) => {
    setConfig(prev => {
      const updated = { ...prev, [field]: value };
      // Sync Key length when encryption changes
      if (field === 'encryption') {
        if (value.includes('128')) updated.keyLength = 128;
        if (value.includes('256')) updated.keyLength = 256;
      }
      return updated;
    });
  };

  const triggerVpnSimulation = () => {
    onAddPackets();
    // Switch to inspector to show the user the simulated traffic
    setActiveTab('inspector');
  };

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">VPN Testbed Configurator</h1>
        <p className="text-textSecondary text-sm">Configure laboratory IPsec parameters and trigger simulated application traffic profiles.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30">
          <h3 className="flex items-center gap-2 font-semibold text-textPrimary mb-6">
            <Settings size={18} className="text-accentColor" />
            <span>VPN Tunnel Protocol Parameters</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col">
              <label className="block text-xs font-semibold text-textSecondary mb-2">Encapsulation Mode</label>
              <select 
                className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-sm outline-none focus:border-accentColor transition-colors cursor-pointer" 
                value={config.mode} 
                onChange={(e) => handleConfigChange('mode', e.target.value)}
              >
                <option value="Tunnel">Tunnel Mode (Full IP Encapsulation)</option>
                <option value="Transport">Transport Mode (Payload Only)</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="block text-xs font-semibold text-textSecondary mb-2">Addressing Protocol</label>
              <select 
                className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-sm outline-none focus:border-accentColor transition-colors cursor-pointer" 
                value={config.ipVersion} 
                onChange={(e) => handleConfigChange('ipVersion', e.target.value)}
              >
                <option value="IPv4">IPv4 Addressing (192.168.1.0/24)</option>
                <option value="IPv6">IPv6 Addressing (fe80::/64)</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="block text-xs font-semibold text-textSecondary mb-2">Cipher Suite (Encryption & Integrity)</label>
              <select 
                className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-sm outline-none focus:border-accentColor transition-colors cursor-pointer" 
                value={config.encryption} 
                onChange={(e) => handleConfigChange('encryption', e.target.value)}
              >
                <option value="AES-256-GCM">AES-256-GCM (Authenticated Encryption)</option>
                <option value="AES-128-GCM">AES-128-GCM (Authenticated Encryption)</option>
                <option value="AES-256-CBC-HMAC">AES-256-CBC + HMAC-SHA256 (Vulnerable to padding oracle)</option>
                <option value="AES-128-CBC-HMAC">AES-128-CBC + HMAC-SHA1 (Legacy Strength)</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="block text-xs font-semibold text-textSecondary mb-2">Diffie-Hellman Key Exchange Group</label>
              <select 
                className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-sm outline-none focus:border-accentColor transition-colors cursor-pointer" 
                value={config.dhGroup} 
                onChange={(e) => handleConfigChange('dhGroup', parseInt(e.target.value))}
              >
                <option value={19}>Group 19 (ECDH - NIST P-256 Curve)</option>
                <option value={20}>Group 20 (ECDH - NIST P-384 Curve)</option>
                <option value={14}>Group 14 (MODP - 2048-bit Legacy)</option>
                <option value={5}>Group 5 (MODP - 1536-bit UNSAFE)</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="block text-xs font-semibold text-textSecondary mb-2">Perfect Forward Secrecy (PFS)</label>
              <select 
                className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-sm outline-none focus:border-accentColor transition-colors cursor-pointer" 
                value={config.pfs ? "true" : "false"} 
                onChange={(e) => handleConfigChange('pfs', e.target.value === "true")}
              >
                <option value="true">PFS Enabled (Generates new DH keys for SAs)</option>
                <option value="false">PFS Disabled (Re-uses Phase 1 DH keys)</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="block text-xs font-semibold text-textSecondary mb-2">Security Association Lifetime (Seconds)</label>
              <input 
                type="number" 
                className="w-full py-2 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-sm outline-none focus:border-accentColor transition-colors" 
                value={config.lifetime}
                onChange={(e) => handleConfigChange('lifetime', parseInt(e.target.value) || 28800)}
              />
            </div>

            <div className="md:col-span-2 mt-2">
              <div className="flex items-center gap-3">
                <input 
                  type="checkbox" 
                  id="replay" 
                  checked={config.replayProtection} 
                  onChange={(e) => handleConfigChange('replayProtection', e.target.checked)}
                  className="w-4 h-4 rounded border-borderColor text-accentColor bg-bgTertiary focus:ring-0 focus:ring-offset-0 cursor-pointer"
                />
                <label htmlFor="replay" className="text-sm text-textPrimary cursor-pointer selection:bg-transparent">
                  Enable IPsec Anti-Replay Protection Window (Sequence Number validation)
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Traffic Trigger Control Panel */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30 flex flex-col justify-between">
          <div>
            <h3 className="flex items-center gap-2 font-semibold text-textPrimary mb-3">
              <Radio size={18} className="text-successColor" />
              <span>Traffic Injection Engine</span>
            </h3>
            <p className="text-xs text-textSecondary mb-5">
              Inject application traffic inside the simulated IPsec tunnel to test the AI classifier's payload identification.
            </p>

            <div className="flex flex-col mb-4">
              <label className="block text-xs font-semibold text-textSecondary mb-2">Select Traffic Profile</label>
              <select 
                className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-sm outline-none focus:border-accentColor transition-colors cursor-pointer"
                value={config.trafficProfile}
                onChange={(e) => handleConfigChange('trafficProfile', e.target.value)}
              >
                <option value="WhatsApp">WhatsApp Message Flows</option>
                <option value="VoIP">VoIP voice calling streams</option>
                <option value="Video Streaming">4K Video stream (Netflix)</option>
                <option value="Web-browsing">Standard HTTPS web browsing</option>
                <option value="E-mail">Secure SMTP / IMAP flows</option>
                <option value="ICMP">ICMP Ping / Traceroute packets</option>
              </select>
            </div>

            <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor text-xs text-textSecondary">
              <span className="font-semibold text-textPrimary block mb-1">Traffic Signature Info:</span>
              Injects encrypted packets simulating packet sizes, lengths, and intervals characteristic of the selected application profile.
            </div>
          </div>

          <div className="mt-6">
            <button className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-lg text-sm font-bold cursor-pointer transition-all duration-200 border-none bg-accentColor text-white hover:bg-violet-600 hover:shadow-[0_0_12px_rgba(139,92,246,0.3)]" onClick={triggerVpnSimulation}>
              <Play size={16} />
              <span>Establish VPN & Capture</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
