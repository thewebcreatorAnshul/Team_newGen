import React, { useState } from 'react';
import { 
  Sliders, Plus, Play, Square, Copy, Edit, Trash2, Eye, Download, 
  Settings, CheckCircle, AlertTriangle, Shield, Radio, Terminal, Database, Server, ArrowRight 
} from 'lucide-react';
import Dialog from './common/Dialog';

export default function TestbedConfigurator({ config, setConfig, onAddPackets }) {
  const [view, setView] = useState('list'); // list, wizard, edit
  const [activeStep, setActiveStep] = useState(1);
  const [selectedTestbed, setSelectedTestbed] = useState(null);
  const [isExportOpen, setIsExportOpen] = useState(false);

  // Default testbed datasets
  const [testbeds, setTestbeds] = useState([
    {
      id: 'tb-9f8c',
      name: 'Primary Gateway Audit Scope',
      desc: 'NIST compliance testbed mapping staging office connections.',
      environment: 'Staging Lab',
      ipStack: 'IPv4',
      srcGateway: '192.168.1.1',
      destGateway: '10.0.0.1',
      srcSubnet: '192.168.10.0/24',
      destSubnet: '10.10.10.0/24',
      natMapping: '203.0.113.50',
      ipsecEnabled: true,
      mode: 'Tunnel',
      protocol: 'ESP',
      encryption: 'AES-256-GCM',
      authentication: 'HMAC-SHA256',
      ikeVersion: 'IKEv2',
      dhGroup: 19,
      pfsEnabled: true,
      pfsGroup: 19,
      lifetime: 28800,
      rekeyInterval: 3600,
      replayWindow: 64,
      antiReplay: true,
      dpd: true,
      trafficProfile: 'WhatsApp',
      status: 'Stopped',
      created: '2026-08-28 14:32:00'
    },
    {
      id: 'tb-4a7b',
      name: 'Legacy Branch Connection',
      desc: 'Audit configuration testing older hash ciphers.',
      environment: 'Development Lab',
      ipStack: 'Dual Stack',
      srcGateway: '192.168.2.1',
      destGateway: '192.168.5.1',
      srcSubnet: '192.168.20.0/24',
      destSubnet: '192.168.50.0/24',
      natMapping: 'None',
      ipsecEnabled: true,
      mode: 'Transport',
      protocol: 'ESP',
      encryption: 'AES-128-CBC',
      authentication: 'HMAC-SHA256',
      ikeVersion: 'IKEv1',
      dhGroup: 5,
      pfsEnabled: false,
      pfsGroup: 5,
      lifetime: 86400,
      rekeyInterval: 7200,
      replayWindow: 32,
      antiReplay: false,
      dpd: false,
      trafficProfile: 'ICMP',
      status: 'Running',
      created: '2026-08-29 11:20:00'
    }
  ]);

  // Wizard form state
  const [form, setForm] = useState({
    name: '',
    desc: '',
    environment: 'Laboratory 1',
    ipStack: 'IPv4',
    srcGateway: '192.168.1.100',
    destGateway: '10.0.0.2',
    srcSubnet: '192.168.1.0/24',
    destSubnet: '10.0.0.0/24',
    natMapping: '203.0.113.80',
    ipsecEnabled: true,
    mode: 'Tunnel',
    protocol: 'ESP',
    encryption: 'AES-256-GCM',
    authentication: 'HMAC-SHA256',
    ikeVersion: 'IKEv2',
    dhGroup: 19,
    pfsEnabled: true,
    pfsGroup: 19,
    lifetime: 28800,
    rekeyInterval: 3600,
    replayWindow: 64,
    antiReplay: true,
    dpd: true,
    trafficProfile: 'WhatsApp'
  });

  // Calculate Security Score mockup
  const getSecurityScore = (tb) => {
    let score = 95;
    if (tb.encryption.includes('CBC')) score -= 20;
    if (tb.dhGroup < 14) score -= 25;
    if (!tb.pfsEnabled) score -= 30;
    if (tb.lifetime > 86400) score -= 10;
    if (!tb.antiReplay) score -= 15;
    return Math.max(5, score);
  };

  const getSecurityGrade = (score) => {
    if (score >= 85) return { grade: 'A', color: 'text-successColor bg-successColor/10 border-successColor/20' };
    if (score >= 70) return { grade: 'B', color: 'text-warningColor bg-warningColor/10 border-warningColor/20' };
    if (score >= 50) return { grade: 'C', color: 'text-warningColor bg-warningColor/10 border-warningColor/20' };
    return { grade: 'F', color: 'text-dangerColor bg-dangerColor/10 border-dangerColor/20' };
  };

  // Generate strongswan ipsec.conf text preview
  const generateStrongSwanConfig = (tb) => {
    return `# /etc/ipsec.conf - CipherScope simulated setup\n# Generated: ${tb.created || new Date().toISOString()}\n\nconn ${tb.name.toLowerCase().replace(/\s+/g, '-')}\n    authby=secret\n    type=${tb.mode.toLowerCase()}\n    left=${tb.srcGateway}\n    leftsubnet=${tb.srcSubnet}\n    right=${tb.destGateway}\n    rightsubnet=${tb.destSubnet}\n    ike=${tb.ikeVersion.toLowerCase()}-${tb.encryption.toLowerCase().includes('gcm') ? 'aes256gcm16' : 'aes256'}-${tb.authentication.toLowerCase().replace('-', '')}-modp${tb.dhGroup}!\n    esp=${tb.encryption.toLowerCase().includes('gcm') ? 'aes256gcm16' : 'aes256'}-${tb.authentication.toLowerCase().replace('-', '')}!\n    keylife=${tb.lifetime}s\n    rekeymargin=${tb.rekeyInterval}s\n    dpdaction=${tb.dpd ? 'restart' : 'none'}\n    auto=start`;
  };

  const handleCreateTestbed = () => {
    const id = `tb-${Math.random().toString(16).substring(2, 6)}`;
    const newTb = {
      ...form,
      id: id,
      status: 'Stopped',
      created: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setTestbeds([...testbeds, newTb]);
    setView('list');
    setSelectedTestbed(newTb);
  };

  const handleDuplicate = (tb) => {
    const newTb = {
      ...tb,
      id: `tb-${Math.random().toString(16).substring(2, 6)}`,
      name: `${tb.name} (Copy)`,
      status: 'Stopped',
      created: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setTestbeds([...testbeds, newTb]);
  };

  const handleDelete = (id) => {
    setTestbeds(testbeds.filter(tb => tb.id !== id));
    if (selectedTestbed?.id === id) setSelectedTestbed(null);
  };

  const handleStartStop = (id) => {
    setTestbeds(testbeds.map(tb => {
      if (tb.id === id) {
        const nextStatus = tb.status === 'Running' ? 'Stopped' : 'Running';
        if (nextStatus === 'Running') {
          // Trigger mock traffic flow captures in main state
          onAddPackets();
        }
        return { ...tb, status: nextStatus };
      }
      return tb;
    }));
    // Sync details pane state
    setTimeout(() => {
      setSelectedTestbed(prev => {
        if (!prev) return null;
        const current = testbeds.find(t => t.id === prev.id);
        if (!current) return null;
        return { ...current, status: current.status === 'Running' ? 'Stopped' : 'Running' };
      });
    }, 100);
  };

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
      
      {/* Simulation Banner Notice */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">LAB SIMULATION ENVIRONMENT</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            Testbed generation is running in local simulation mode. Starting a testbed initializes synthetic packet injection for pipeline diagnostics. No actual physical VPN interfaces are established.
          </p>
        </div>
      </div>

      {view === 'list' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left panel: list of testbeds */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-textPrimary">VPN Testbeds</h1>
                <p className="text-xs text-textSecondary">Manage active simulated laboratory VPN audit nodes.</p>
              </div>
              <button 
                onClick={() => { setView('wizard'); setActiveStep(1); }}
                className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none"
              >
                <Plus size={14} />
                <span>Create Testbed</span>
              </button>
            </div>

            <div className="bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-bgTertiary text-textSecondary font-semibold border-b border-borderColor">
                      <th className="py-3 px-4">Testbed Name</th>
                      <th className="py-3 px-4">Mode / IP</th>
                      <th className="py-3 px-4">Cipher</th>
                      <th className="py-3 px-4">Post-Grade</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-textPrimary font-mono">
                    {testbeds.map(tb => {
                      const score = getSecurityScore(tb);
                      const grade = getSecurityGrade(score);
                      const isRunning = tb.status === 'Running';
                      return (
                        <tr 
                          key={tb.id} 
                          className={`border-b border-borderColor hover:bg-bgTertiary/30 transition-colors cursor-pointer ${
                            selectedTestbed?.id === tb.id ? 'bg-accentColor/5' : ''
                          }`}
                          onClick={() => setSelectedTestbed(tb)}
                        >
                          <td className="py-3 px-4 font-sans font-semibold flex items-center gap-2">
                            <Sliders size={13} className="text-accentColor shrink-0" />
                            <span>{tb.name}</span>
                          </td>
                          <td className="py-3 px-4 font-sans text-textSecondary">{tb.mode} / {tb.ipStack}</td>
                          <td className="py-3 px-4">{tb.encryption}</td>
                          <td className="py-3 px-4 font-sans">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${grade.color}`}>
                              Grade {grade.grade}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-sans">
                            <span className={`flex items-center gap-1.5 text-[10px] font-bold ${
                              isRunning ? 'text-successColor' : 'text-textSecondary'
                            }`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${isRunning ? 'bg-successColor glow-dot' : 'bg-gray-600'}`}></span>
                              <span>{tb.status}</span>
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right font-sans" onClick={(e) => e.stopPropagation()}>
                            <button 
                              onClick={() => handleStartStop(tb.id)}
                              className={`p-1.5 rounded border border-borderColor transition-colors cursor-pointer mr-1 bg-bgTertiary ${
                                isRunning ? 'text-dangerColor hover:bg-red-500/10' : 'text-successColor hover:bg-emerald-500/10'
                              }`}
                              title={isRunning ? 'Stop Simulation' : 'Start Simulation'}
                            >
                              {isRunning ? <Square size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
                            </button>
                            <button 
                              onClick={() => handleDuplicate(tb)}
                              className="p-1.5 text-textSecondary hover:text-textPrimary bg-bgTertiary border border-borderColor rounded transition-colors cursor-pointer mr-1"
                              title="Duplicate Configuration"
                            >
                              <Copy size={12} />
                            </button>
                            <button 
                              onClick={() => handleDelete(tb.id)}
                              className="p-1.5 text-textSecondary hover:text-dangerColor bg-bgTertiary border border-borderColor rounded transition-colors cursor-pointer"
                              title="Delete Testbed"
                            >
                              <Trash2 size={12} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right panel: Details showing NAT mappings, Subnets, ipsec.conf */}
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 h-fit flex flex-col gap-4 shadow-2xl">
            {selectedTestbed ? (
              <>
                <div className="flex justify-between items-start border-b border-borderColor pb-3 mb-1">
                  <div>
                    <h3 className="font-bold text-sm text-textPrimary">{selectedTestbed.name}</h3>
                    <span className="text-[10px] text-textSecondary/60 font-mono">ID: {selectedTestbed.id}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    selectedTestbed.status === 'Running' ? 'bg-successColor/10 text-successColor' : 'bg-gray-800 text-textSecondary'
                  }`}>
                    {selectedTestbed.status}
                  </span>
                </div>

                <div className="flex flex-col gap-3.5 text-xs">
                  {/* Detailed Subnets and NAT data */}
                  <div className="p-3.5 bg-bgTertiary rounded-lg border border-borderColor flex flex-col gap-2.5">
                    <span className="text-[9px] uppercase tracking-wider text-textSecondary font-bold block mb-1">Network Subnets & NAT mappings</span>
                    <div className="grid grid-cols-2 gap-3.5 font-mono text-[10px]">
                      <div>
                        <span className="text-textSecondary block">Src Subnet</span>
                        <strong className="text-textPrimary">{selectedTestbed.srcSubnet}</strong>
                      </div>
                      <div>
                        <span className="text-textSecondary block">Dst Subnet</span>
                        <strong className="text-textPrimary">{selectedTestbed.destSubnet}</strong>
                      </div>
                      <div>
                        <span className="text-textSecondary block">NAT Public IP</span>
                        <strong className="text-textPrimary">{selectedTestbed.natMapping}</strong>
                      </div>
                      <div>
                        <span className="text-textSecondary block">IP Stack Mode</span>
                        <strong className="text-textPrimary">{selectedTestbed.ipStack}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Config settings */}
                  <div className="flex flex-col gap-2 border-b border-borderColor pb-3">
                    <strong className="text-textPrimary block">Security Posture Audit</strong>
                    <div className="flex justify-between text-textSecondary">
                      <span>Encryption Suite:</span>
                      <strong className="text-textPrimary font-mono">{selectedTestbed.encryption}</strong>
                    </div>
                    <div className="flex justify-between text-textSecondary">
                      <span>PFS Exchange:</span>
                      <strong className={selectedTestbed.pfsEnabled ? 'text-successColor' : 'text-dangerColor'}>
                        {selectedTestbed.pfsEnabled ? 'Enabled (Group 19)' : 'Disabled'}
                      </strong>
                    </div>
                    <div className="flex justify-between text-textSecondary">
                      <span>Traffic Injection:</span>
                      <strong className="text-textPrimary font-mono">{selectedTestbed.trafficProfile}</strong>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setIsExportOpen(true)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.5 border border-borderColor rounded-lg bg-bgTertiary text-xs text-textPrimary font-semibold hover:bg-borderColor transition-colors cursor-pointer"
                    >
                      <Eye size={12} />
                      <span>View Config</span>
                    </button>
                    <button 
                      onClick={() => {
                        const element = document.createElement("a");
                        const file = new Blob([generateStrongSwanConfig(selectedTestbed)], {type: 'text/plain'});
                        element.href = URL.createObjectURL(file);
                        element.download = `ipsec-${selectedTestbed.id}.conf`;
                        document.body.appendChild(element);
                        element.click();
                      }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.5 border border-borderColor rounded-lg bg-bgTertiary text-xs text-textPrimary font-semibold hover:bg-borderColor transition-colors cursor-pointer"
                    >
                      <Download size={12} />
                      <span>Export Config</span>
                    </button>
                  </div>
                </div>

                {/* Packet Simulation Console */}
                {selectedTestbed.status === 'Running' && (
                  <div className="border-t border-borderColor pt-4 mt-2">
                    <span className="text-[10px] font-bold text-textSecondary uppercase tracking-wider block mb-2">Simulated Live Packet Console</span>
                    <div className="p-3 bg-bgPrimary border border-borderColor rounded-lg font-mono text-[9px] text-emerald-400 max-h-28 overflow-y-auto leading-relaxed">
                      <div>IP: TTL=64 TOS=0x00 ID=0x5c42 IPsec Encap=ESP</div>
                      <div>ESP: SPI=0xa78b5c92 SEQ=102 Length={selectedTestbed.trafficProfile === 'Video streaming' ? 1420 : 180}</div>
                      <div>Signature Match: {selectedTestbed.trafficProfile} Flow (98.2% conf)</div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16 text-textSecondary">
                <Sliders size={36} className="mx-auto mb-2 text-borderColor" />
                <p className="text-xs">Select a VPN testbed from the database list to inspect diagnostic subnets, configuration codeblocks, and trace details.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wizard Form View */}
      {view === 'wizard' && (
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-2xl max-w-2xl mx-auto w-full">
          {/* Header Step Nav */}
          <div className="flex justify-between items-center border-b border-borderColor pb-3 mb-6">
            <div>
              <h2 className="font-bold text-base text-textPrimary">Create Testbed Wizard</h2>
              <span className="text-xs text-textSecondary font-mono">Step {activeStep} of 8 — {
                activeStep === 1 ? 'Basic configuration' :
                activeStep === 2 ? 'IPsec parameters' :
                activeStep === 3 ? 'Encryption suites' :
                activeStep === 4 ? 'Key exchange details' :
                activeStep === 5 ? 'Perfect Forward Secrecy' :
                activeStep === 6 ? 'Security Associations' :
                activeStep === 7 ? 'Traffic injection profiles' : 'Final configuration review'
              }</span>
            </div>
            <button 
              onClick={() => setView('list')}
              className="py-1 px-3 rounded border border-borderColor bg-bgTertiary text-[10px] text-textSecondary hover:text-textPrimary transition-colors cursor-pointer"
            >
              Cancel Wizard
            </button>
          </div>

          {/* Form Step Content rendering */}
          <div className="min-h-56 flex flex-col gap-4 text-xs md:text-sm">
            {activeStep === 1 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Testbed Name</label>
                  <input 
                    type="text" 
                    placeholder="E.g. Branch-office-primary"
                    className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Description</label>
                  <textarea 
                    placeholder="Explain testbed purpose..."
                    className="w-full py-2 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors min-h-[70px]"
                    value={form.desc}
                    onChange={(e) => setForm({ ...form, desc: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Environment</label>
                    <select 
                      className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs cursor-pointer outline-none focus:border-accentColor"
                      value={form.environment}
                      onChange={(e) => setForm({ ...form, environment: e.target.value })}
                    >
                      <option value="Laboratory 1">Laboratory 1</option>
                      <option value="Staging Network">Staging Network</option>
                      <option value="Corporate Staging">Corporate Staging</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">IP Addressing Stack</label>
                    <select 
                      className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs cursor-pointer outline-none focus:border-accentColor"
                      value={form.ipStack}
                      onChange={(e) => setForm({ ...form, ipStack: e.target.value })}
                    >
                      <option value="IPv4">IPv4 Stack</option>
                      <option value="IPv6">IPv6 Stack</option>
                      <option value="Dual Stack">Dual Stack</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeStep === 2 && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 p-3 bg-bgTertiary/50 border border-borderColor rounded-lg">
                  <input 
                    type="checkbox" 
                    id="ipsecCheck" 
                    checked={form.ipsecEnabled}
                    onChange={(e) => setForm({ ...form, ipsecEnabled: e.target.checked })}
                    className="w-4 h-4 rounded border-borderColor text-accentColor bg-bgTertiary focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  />
                  <label htmlFor="ipsecCheck" className="text-xs text-textPrimary cursor-pointer">
                    Enable Encapsulation protocols (IKE/ESP tunnels)
                  </label>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">IPsec Mode</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer text-xs">
                      <input type="radio" name="mode" checked={form.mode === 'Tunnel'} onChange={() => setForm({...form, mode: 'Tunnel'})} className="accent-accentColor" />
                      <span>Tunnel Mode (Full IP Header Encapsulation)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-xs">
                      <input type="radio" name="mode" checked={form.mode === 'Transport'} onChange={() => setForm({...form, mode: 'Transport'})} className="accent-accentColor" />
                      <span>Transport Mode (Payload Encapsulation Only)</span>
                    </label>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 mt-2">
                  <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Protocol type</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer text-xs">
                      <input type="radio" name="protocol" checked={form.protocol === 'ESP'} onChange={() => setForm({...form, protocol: 'ESP'})} className="accent-accentColor" />
                      <span>ESP (Encapsulating Security Payload)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-xs">
                      <input type="radio" name="protocol" checked={form.protocol === 'AH'} onChange={() => setForm({...form, protocol: 'AH'})} className="accent-accentColor" />
                      <span>AH (Authentication Header)</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeStep === 3 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Encryption Algorithm</label>
                  <select 
                    className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs cursor-pointer outline-none focus:border-accentColor"
                    value={form.encryption}
                    onChange={(e) => setForm({ ...form, encryption: e.target.value })}
                  >
                    <option value="AES-256-GCM">AES-256-GCM (Authenticated Encryption)</option>
                    <option value="AES-128-GCM">AES-128-GCM (Authenticated Encryption)</option>
                    <option value="AES-256-CBC">AES-256-CBC (Cipher Block Chaining)</option>
                    <option value="AES-128-CBC">AES-128-CBC (Cipher Block Chaining)</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Authentication Hash</label>
                  <select 
                    className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs cursor-pointer outline-none focus:border-accentColor"
                    value={form.authentication}
                    onChange={(e) => setForm({ ...form, authentication: e.target.value })}
                  >
                    <option value="HMAC-SHA256">HMAC-SHA256 (NIST SHA-2)</option>
                    <option value="HMAC-SHA384">HMAC-SHA384 (NIST SHA-2)</option>
                    <option value="HMAC-SHA512">HMAC-SHA512 (NIST SHA-2)</option>
                  </select>
                </div>
              </div>
            )}

            {activeStep === 4 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Key Exchange Protocol</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer text-xs">
                      <input type="radio" name="ikeVersion" checked={form.ikeVersion === 'IKEv2'} onChange={() => setForm({...form, ikeVersion: 'IKEv2'})} className="accent-accentColor" />
                      <span>IKEv2 (Modern exchange RFC 7296)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-xs">
                      <input type="radio" name="ikeVersion" checked={form.ikeVersion === 'IKEv1'} onChange={() => setForm({...form, ikeVersion: 'IKEv1'})} className="accent-accentColor" />
                      <span>IKEv1 (Legacy exchange)</span>
                    </label>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 mt-2">
                  <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Diffie-Hellman (DH) Group</label>
                  <select 
                    className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs cursor-pointer outline-none focus:border-accentColor"
                    value={form.dhGroup}
                    onChange={(e) => setForm({ ...form, dhGroup: parseInt(e.target.value) })}
                  >
                    <option value="19">Group 19 (ECDH - 256-bit Elliptic curve)</option>
                    <option value="20">Group 20 (ECDH - 384-bit Elliptic curve)</option>
                    <option value="21">Group 21 (ECDH - 521-bit Elliptic curve)</option>
                    <option value="14">Group 14 (MODP 2048-bit minimum secure)</option>
                    <option value="15">Group 15 (MODP 3072-bit)</option>
                    <option value="16">Group 16 (MODP 4096-bit)</option>
                    <option value="5">Group 5 (MODP 1536-bit UNSAFE)</option>
                    <option value="2">Group 2 (MODP 1024-bit UNSAFE)</option>
                    <option value="1">Group 1 (MODP 768-bit UNSAFE)</option>
                  </select>
                </div>
              </div>
            )}

            {activeStep === 5 && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 p-3 bg-bgTertiary/50 border border-borderColor rounded-lg">
                  <input 
                    type="checkbox" 
                    id="pfsCheck" 
                    checked={form.pfsEnabled}
                    onChange={(e) => setForm({ ...form, pfsEnabled: e.target.checked })}
                    className="w-4 h-4 rounded border-borderColor text-accentColor bg-bgTertiary focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  />
                  <label htmlFor="pfsCheck" className="text-xs text-textPrimary cursor-pointer">
                    Enable Perfect Forward Secrecy (PFS)
                  </label>
                </div>

                {form.pfsEnabled && (
                  <div className="flex flex-col gap-1.5 animate-fade-in">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">PFS Key Agreement Group</label>
                    <select 
                      className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs cursor-pointer outline-none"
                      value={form.pfsGroup}
                      onChange={(e) => setForm({ ...form, pfsGroup: parseInt(e.target.value) })}
                    >
                      <option value="19">Group 19 (ECDH - 256-bit Elliptic curve)</option>
                      <option value="20">Group 20 (ECDH - 384-bit Elliptic curve)</option>
                      <option value="14">Group 14 (MODP 2048-bit)</option>
                    </select>
                  </div>
                )}
              </div>
            )}

            {activeStep === 6 && (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">SA Key Lifetime (Seconds)</label>
                    <input 
                      type="number" 
                      className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none"
                      value={form.lifetime}
                      onChange={(e) => setForm({ ...form, lifetime: parseInt(e.target.value) || 28800 })}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Rekey Interval (Seconds)</label>
                    <input 
                      type="number" 
                      className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none"
                      value={form.rekeyInterval}
                      onChange={(e) => setForm({ ...form, rekeyInterval: parseInt(e.target.value) || 3600 })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Anti-Replay Protection Window Size</label>
                    <select 
                      className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs cursor-pointer outline-none"
                      value={form.replayWindow}
                      onChange={(e) => setForm({ ...form, replayWindow: parseInt(e.target.value) })}
                    >
                      <option value="32">32 Frames Window</option>
                      <option value="64">64 Frames Window (Recommended)</option>
                      <option value="128">128 Frames Window</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-3 justify-center">
                    <div className="flex items-center gap-3">
                      <input 
                        type="checkbox" 
                        id="antiReplayCheck" 
                        checked={form.antiReplay}
                        onChange={(e) => setForm({ ...form, antiReplay: e.target.checked })}
                        className="w-4 h-4 rounded border-borderColor text-accentColor bg-bgTertiary focus:ring-0 cursor-pointer"
                      />
                      <label htmlFor="antiReplayCheck" className="text-xs text-textPrimary cursor-pointer">Enable Sequence Counter</label>
                    </div>
                    <div className="flex items-center gap-3">
                      <input 
                        type="checkbox" 
                        id="dpdCheck" 
                        checked={form.dpd}
                        onChange={(e) => setForm({ ...form, dpd: e.target.checked })}
                        className="w-4 h-4 rounded border-borderColor text-accentColor bg-bgTertiary focus:ring-0 cursor-pointer"
                      />
                      <label htmlFor="dpdCheck" className="text-xs text-textPrimary cursor-pointer">Enable Dead Peer Detection</label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeStep === 7 && (
              <div className="flex flex-col gap-4">
                <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider mb-1">Select Simulated Traffic Payload Profile</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    { val: 'ICMP', label: 'ICMP Pings' },
                    { val: 'Web-browsing', label: 'HTTPS Web' },
                    { val: 'E-mail', label: 'SMTP Mail' },
                    { val: 'VoIP', label: 'VoIP Voice RTP' },
                    { val: 'WhatsApp', label: 'WhatsApp messaging' },
                    { val: 'Video Streaming', label: 'Video stream' }
                  ].map(t => (
                    <label 
                      key={t.val} 
                      className={`p-3 border rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
                        form.trafficProfile === t.val 
                          ? 'bg-accentColor/10 border-accentColor text-textPrimary' 
                          : 'bg-bgTertiary/40 border-borderColor text-textSecondary hover:text-textPrimary hover:bg-bgTertiary'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="traffic" 
                        checked={form.trafficProfile === t.val} 
                        onChange={() => setForm({...form, trafficProfile: t.val})} 
                        className="accent-accentColor"
                      />
                      <span className="text-xs font-semibold">{t.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {activeStep === 8 && (
              <div className="flex flex-col gap-4 font-sans text-xs">
                <strong className="text-textPrimary text-sm block">Review VPN Configurations Summary</strong>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-bgTertiary rounded-lg border border-borderColor font-mono text-[10px]">
                  <div>
                    <span className="text-textSecondary block">Name</span>
                    <strong className="text-textPrimary">{form.name}</strong>
                  </div>
                  <div>
                    <span className="text-textSecondary block">Environment</span>
                    <strong className="text-textPrimary">{form.environment}</strong>
                  </div>
                  <div>
                    <span className="text-textSecondary block">Mode</span>
                    <strong className="text-textPrimary">{form.mode}</strong>
                  </div>
                  <div>
                    <span className="text-textSecondary block">Encryption Suite</span>
                    <strong className="text-textPrimary">{form.encryption}</strong>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] text-textSecondary uppercase font-bold">StrongSwan configuration preview (`ipsec.conf`)</span>
                  <pre className="bg-bgPrimary p-4 border border-borderColor rounded-lg text-[9px] font-mono text-emerald-400 overflow-x-auto leading-relaxed max-h-40">
                    {generateStrongSwanConfig(form)}
                  </pre>
                </div>
              </div>
            )}
          </div>

          {/* Footer step button actions */}
          <div className="border-t border-borderColor pt-4 mt-6 flex justify-between items-center">
            <button 
              disabled={activeStep === 1}
              onClick={() => setActiveStep(prev => prev - 1)}
              className="py-2 px-4 rounded-lg text-xs font-bold border border-borderColor bg-bgTertiary text-textSecondary hover:text-textPrimary hover:bg-borderColor transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
            >
              Previous
            </button>

            {activeStep < 8 ? (
              <button 
                onClick={() => {
                  // Basic validation for Step 1
                  if (activeStep === 1 && !form.name.trim()) return alert('Testbed Name is required.');
                  setActiveStep(prev => prev + 1);
                }}
                className="py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-colors cursor-pointer border-none"
              >
                Next Step
              </button>
            ) : (
              <button 
                onClick={handleCreateTestbed}
                className="py-2 px-6 rounded-lg text-xs font-bold bg-successColor text-white hover:bg-emerald-600 transition-colors cursor-pointer border-none shadow-[0_0_12px_rgba(16,185,129,0.2)]"
              >
                Create Testbed
              </button>
            )}
          </div>
        </div>
      )}

      {/* Export Configuration Dialog overlay */}
      <Dialog isOpen={isExportOpen} onClose={() => setIsExportOpen(false)} title="Export Tunnel Configuration">
        {selectedTestbed && (
          <div className="flex flex-col gap-4 font-mono text-xs">
            <pre className="bg-bgPrimary border border-borderColor p-4 rounded-lg text-[9px] text-emerald-400 overflow-x-auto leading-relaxed max-h-72">
              {generateStrongSwanConfig(selectedTestbed)}
            </pre>
            <div className="flex justify-end gap-2 font-sans mt-2">
              <button 
                onClick={() => setIsExportOpen(false)}
                className="py-1.5 px-4 border border-borderColor bg-bgTertiary text-textSecondary hover:text-textPrimary rounded-lg text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Dialog>

    </div>
  );
}
