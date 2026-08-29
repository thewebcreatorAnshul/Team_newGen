import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, Activity, Lock, Cpu, Network, Radio, AlertTriangle, 
  Terminal, ShieldCheck, CheckCircle, Info, RefreshCw, BarChart2, Server 
} from 'lucide-react';
import Toast from './common/Toast';
import LoadingState from './common/LoadingState';

export default function DashboardOverview({ config, stats, onAddPackets }) {
  const [networkRate, setNetworkRate] = useState(124);
  const [activeCaps, setActiveCaps] = useState(1);
  const [dateRange, setDateRange] = useState('Last 24 Hours');
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [analyzedCount, setAnalyzedCount] = useState(235102);

  const handleDateChange = (val) => {
    setDateRange(val);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (val === 'Last 24 Hours') {
        setAnalyzedCount(235102);
      } else if (val === 'Last 7 Days') {
        setAnalyzedCount(1859230);
      } else {
        setAnalyzedCount(8490212);
      }
      setToastMessage(`Dashboard data range synced: ${val}`);
    }, 600);
  };

  // Simple interval to simulate real-time packet data fluctuation
  useEffect(() => {
    const timer = setInterval(() => {
      setNetworkRate(prev => Math.max(80, Math.min(220, prev + Math.floor(Math.random() * 30) - 15)));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const securityScore = 87;

  const scoreBreakdowns = [
    { label: 'Cryptography Suite', pct: 90, color: 'bg-emerald-500' },
    { label: 'Configuration Margin', pct: 85, color: 'bg-emerald-500' },
    { label: 'Replay Protection Window', pct: 100, color: 'bg-emerald-500' },
    { label: 'Perfect Forward Secrecy (PFS)', pct: config.pfs ? 100 : 0, color: config.pfs ? 'bg-emerald-500' : 'bg-red-500' },
    { label: 'Key Rotation Lifetime', pct: 80, color: 'bg-amber-500' },
    { label: 'Metadata Obfuscation Level', pct: 70, color: 'bg-amber-500' }
  ];

  // SVG parameters
  const radius = 60;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (securityScore / 100) * circumference;

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
      
      {/* Simulation/Demo Notice Alert Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Simulation Sandbox Active</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            CipherScope is running in a controlled laboratory environment. The dashboard metrics, PCAP flows, and AI inferences represent synthesized simulation logs. Production gateway firewalls are currently mock-isolated.
          </p>
        </div>
      </div>

      {/* 1. Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary mb-1">Security Operations Center</h1>
          <p className="text-xs text-textSecondary">Active Node: operator-alpha | Session token verified | System auditing status online</p>
        </div>
        
        {/* Date Selector & Inject Button */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select 
            value={dateRange}
            onChange={(e) => handleDateChange(e.target.value)}
            className="py-1.5 px-3 bg-bgSecondary border border-borderColor rounded-lg text-textPrimary text-xs cursor-pointer outline-none"
          >
            <option value="Last 24 Hours">Last 24 Hours</option>
            <option value="Last 7 Days">Last 7 Days</option>
            <option value="Last 30 Days">Last 30 Days</option>
          </select>

          <button 
            onClick={onAddPackets}
            className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none shadow-[0_0_12px_rgba(99,102,241,0.2)]"
          >
            <RefreshCw size={12} />
            <span>Inject Packet Stream</span>
          </button>
        </div>
      </div>

      {/* 2. System Status Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'VPN Testbeds', val: '3 Active', desc: 'Modes: Tunnel/Transport', icon: Lock, color: 'text-accentColor' },
          { label: 'Active Captures', val: activeCaps, desc: 'Interface: ipsec0', icon: Radio, color: 'text-successColor' },
          { label: 'Packets Analyzed', val: analyzedCount.toLocaleString(), desc: 'Buffer: Wireshark', icon: Network, color: 'text-sky-400' },
          { label: 'AI Classifications', val: '98.2%', desc: 'Deep Models: Deployed', icon: Cpu, color: 'text-indigo-400' },
          { label: 'Security Findings', val: '4 Warnings', desc: 'NIST Standards SP800', icon: ShieldAlert, color: 'text-warningColor' }
        ].map((c, idx) => (
          <div key={idx} className="bg-bgSecondary border border-borderColor rounded-xl p-4 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-[10px] text-textSecondary uppercase font-bold">{c.label}</span>
              <c.icon size={14} className={c.color} />
            </div>
            <div className="mt-2.5">
              {isLoading ? (
                <div className="h-6 w-20 bg-bgTertiary animate-pulse rounded"></div>
              ) : (
                <>
                  <span className="text-xl font-bold text-textPrimary leading-none block">{c.val}</span>
                  <span className="text-[9px] text-textSecondary/60 block mt-1">{c.desc}</span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 3. Security Score (Circular gauge & breakdown) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col md:flex-row lg:flex-col gap-6 items-center justify-between">
          <div className="flex flex-col items-center text-center">
            <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-4">Cryptographic Health</h3>
            
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="transform -rotate-90" width="140" height="140">
                <circle cx="70" cy="70" r={radius} fill="transparent" stroke="#1f2937" strokeWidth={strokeWidth} />
                <circle 
                  cx="70" 
                  cy="70" 
                  r={radius} 
                  fill="transparent" 
                  stroke="#10b981" 
                  strokeWidth={strokeWidth} 
                  strokeDasharray={circumference} 
                  strokeDashoffset={strokeDashoffset} 
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-extrabold text-textPrimary leading-none">{securityScore}</span>
                <span className="text-[9px] text-successColor font-bold uppercase mt-0.5 tracking-wider">A- Grade</span>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full flex flex-col gap-3 font-mono text-[9px]">
            {scoreBreakdowns.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-1">
                <div className="flex justify-between text-textSecondary">
                  <span>{item.label}</span>
                  <span className="font-bold text-textPrimary">{item.pct}%</span>
                </div>
                <div className="h-1 bg-bgTertiary rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Traffic Analysis Chart & 13. Live Network Status */}
        <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider">Simulated Traffic Throughput (Mbps)</h3>
            <div className="flex items-center gap-4 text-[10px] text-textSecondary font-semibold">
              <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-accentColor"></div><span>ESP Tunnel</span></span>
              <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-successColor"></div><span>Negotiation</span></span>
            </div>
          </div>

          {/* SVG line chart plot */}
          <div className="h-32 w-full bg-bgTertiary/40 border border-borderColor rounded-lg relative overflow-hidden flex items-end">
            <svg className="w-full h-full absolute inset-0" viewBox="0 0 300 100" preserveAspectRatio="none">
              <polyline fill="none" stroke="#6366f1" strokeWidth="1.5" points="10,80 50,60 90,75 130,40 170,45 210,20 250,30 290,15" />
              <polyline fill="none" stroke="#10b981" strokeWidth="1.2" points="10,95 50,90 90,85 130,92 170,80 210,88 250,75 290,82" />
            </svg>
            <div className="absolute top-2 left-2 text-[10px] text-textSecondary/60 font-mono">Current: {networkRate} Mbps</div>
            <div className="absolute bottom-1 right-2 text-[10px] text-textSecondary/60 font-mono">Simulation Loop: Active</div>
          </div>

          {/* Live Network Status Details */}
          <div className="grid grid-cols-3 gap-3 text-[10px] font-mono border-t border-borderColor pt-4 mt-4 text-textSecondary">
            <div className="p-2 bg-bgTertiary/50 rounded border border-borderColor">
              <span>Ping Latency</span>
              <p className="text-xs font-bold text-textPrimary mt-0.5">14 ms (Mocked)</p>
            </div>
            <div className="p-2 bg-bgTertiary/50 rounded border border-borderColor">
              <span>Active IPsec SA</span>
              <p className="text-xs font-bold text-textPrimary mt-0.5">SPI=0xa78b5c92</p>
            </div>
            <div className="p-2 bg-bgTertiary/50 rounded border border-borderColor">
              <span>Traffic Profile</span>
              <p className="text-xs font-bold text-textPrimary mt-0.5">{config.trafficProfile}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Protocol distributions & AI Classifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distributions */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
          <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-5">Audit Distribution Parameters</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[10px] text-textSecondary font-mono">
            {/* Protocol */}
            <div className="flex flex-col gap-2.5 p-3 bg-bgTertiary/40 rounded-lg border border-borderColor">
              <span className="font-semibold text-textPrimary">Protocol</span>
              <div className="flex flex-col gap-1.5">
                <div>
                  <div className="flex justify-between mb-0.5"><span>ESP</span><span>92%</span></div>
                  <div className="h-1 bg-bgPrimary rounded-full overflow-hidden"><div className="h-full bg-accentColor w-[92%]" /></div>
                </div>
                <div>
                  <div className="flex justify-between mb-0.5"><span>IKE</span><span>6%</span></div>
                  <div className="h-1 bg-bgPrimary rounded-full overflow-hidden"><div className="h-full bg-indigo-500 w-[6%]" /></div>
                </div>
                <div>
                  <div className="flex justify-between mb-0.5"><span>AH</span><span>2%</span></div>
                  <div className="h-1 bg-bgPrimary rounded-full overflow-hidden"><div className="h-full bg-cyan-500 w-[2%]" /></div>
                </div>
              </div>
            </div>

            {/* Encryption */}
            <div className="flex flex-col gap-2.5 p-3 bg-bgTertiary/40 rounded-lg border border-borderColor">
              <span className="font-semibold text-textPrimary">Encryption</span>
              <div className="flex flex-col gap-1.5">
                <div>
                  <div className="flex justify-between mb-0.5"><span>AES-GCM</span><span>85%</span></div>
                  <div className="h-1 bg-bgPrimary rounded-full overflow-hidden"><div className="h-full bg-emerald-500 w-[85%]" /></div>
                </div>
                <div>
                  <div className="flex justify-between mb-0.5"><span>AES-CBC</span><span>15%</span></div>
                  <div className="h-1 bg-bgPrimary rounded-full overflow-hidden"><div className="h-full bg-amber-500 w-[15%]" /></div>
                </div>
              </div>
            </div>

            {/* IKE version */}
            <div className="flex flex-col gap-2.5 p-3 bg-bgTertiary/40 rounded-lg border border-borderColor">
              <span className="font-semibold text-textPrimary">IKE Version</span>
              <div className="flex flex-col gap-1.5">
                <div>
                  <div className="flex justify-between mb-0.5"><span>IKEv2</span><span>98%</span></div>
                  <div className="h-1 bg-bgPrimary rounded-full overflow-hidden"><div className="h-full bg-indigo-500 w-[98%]" /></div>
                </div>
                <div>
                  <div className="flex justify-between mb-0.5"><span>IKEv1</span><span>2%</span></div>
                  <div className="h-1 bg-bgPrimary rounded-full overflow-hidden"><div className="h-full bg-rose-500 w-[2%]" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Traffic type classification & AI confidence */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
          <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-5">AI Classifier Analysis</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[10px] text-textSecondary font-mono">
            {/* Traffic category */}
            <div className="flex flex-col gap-2.5">
              <span className="font-semibold text-textPrimary">Identified Traffic Category</span>
              <div className="flex flex-col gap-1.5">
                <div>
                  <div className="flex justify-between mb-0.5"><span>VoIP RTP stream</span><span>45%</span></div>
                  <div className="h-1 bg-bgTertiary rounded-full overflow-hidden"><div className="h-full bg-accentColor w-[45%]" /></div>
                </div>
                <div>
                  <div className="flex justify-between mb-0.5"><span>Video stream</span><span>28%</span></div>
                  <div className="h-1 bg-bgTertiary rounded-full overflow-hidden"><div className="h-full bg-indigo-400 w-[28%]" /></div>
                </div>
                <div>
                  <div className="flex justify-between mb-0.5"><span>Web HTML payload</span><span>15%</span></div>
                  <div className="h-1 bg-bgTertiary rounded-full overflow-hidden"><div className="h-full bg-cyan-400 w-[15%]" /></div>
                </div>
              </div>
            </div>

            {/* AI Confidence */}
            <div className="flex flex-col justify-center items-center text-center p-3 bg-bgTertiary/40 rounded-lg border border-borderColor">
              <Cpu size={24} className="text-accentColor mb-2 animate-pulse" />
              <span className="font-semibold text-textPrimary">Classifier Confidence</span>
              <p className="text-[10px] text-textSecondary mt-1 leading-normal">
                Bi-LSTM layers predicted payload stream with <strong className="text-successColor font-bold">97.8%</strong> confidence rating.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Tables and Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Captures & findings */}
        <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col gap-5">
          {/* Captures table */}
          <div>
            <h4 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">Recent Capture Buffer</h4>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[10px] border border-borderColor">
                <thead>
                  <tr className="bg-bgTertiary text-textSecondary border-b border-borderColor">
                    <th className="py-2 px-3">Frame</th>
                    <th className="py-2 px-3">Protocol</th>
                    <th className="py-2 px-3">Source IP</th>
                    <th className="py-2 px-3">Destination IP</th>
                    <th className="py-2 px-3">Info</th>
                  </tr>
                </thead>
                <tbody className="text-textPrimary font-mono">
                  <tr className="border-b border-borderColor">
                    <td className="py-2 px-3 font-semibold">1</td>
                    <td className="py-2 px-3"><span className="px-1.5 py-0.2 rounded bg-blue-500/10 text-blue-400 font-bold">IKEv2</span></td>
                    <td className="py-2 px-3">192.168.1.100</td>
                    <td className="py-2 px-3">10.0.0.2</td>
                    <td className="py-2 px-3">IKE_SA_INIT Request</td>
                  </tr>
                  <tr className="border-b border-borderColor">
                    <td className="py-2 px-3 font-semibold">2</td>
                    <td className="py-2 px-3"><span className="px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 font-bold">ESP</span></td>
                    <td className="py-2 px-3">10.0.0.2</td>
                    <td className="py-2 px-3">192.168.1.100</td>
                    <td className="py-2 px-3">ESP (SPI=0xa78b5c92, SEQ=1)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Findings table */}
          <div>
            <h4 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">Compliance Findings Log</h4>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[10px] border border-borderColor">
                <thead>
                  <tr className="bg-bgTertiary text-textSecondary border-b border-borderColor">
                    <th className="py-2 px-3">Identified Audited Vector</th>
                    <th className="py-2 px-3">Severity</th>
                    <th className="py-2 px-3">Status</th>
                    <th className="py-2 px-3">Auditor Action</th>
                  </tr>
                </thead>
                <tbody className="text-textPrimary font-mono">
                  <tr className="border-b border-borderColor">
                    <td className="py-2 px-3 font-semibold">Legacy MODP Diffie-Hellman Group</td>
                    <td className="py-2 px-3"><span className="px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-400 font-bold">Medium</span></td>
                    <td className="py-2 px-3">Vulnerable</td>
                    <td className="py-2 px-3 font-sans">Transition to ECDH Group 19/20.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* System Activity Timeline */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
          <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-5">System Activity Timeline</h3>
          <div className="flex flex-col gap-4 font-mono text-[10px] text-textSecondary leading-normal">
            {[
              { time: '22:45:12', type: 'info', text: 'Tunnel simulation buffer successfully initialized' },
              { time: '22:42:09', type: 'action', text: 'Operator updated cipher settings to AES-256-GCM' },
              { time: '22:38:00', type: 'scan', text: 'Neural network inference classification triggered' },
              { time: '22:35:45', type: 'auth', text: 'Operator Alpha validated credentials' }
            ].map((event, idx) => (
              <div key={idx} className="flex gap-3 items-start border-l-2 border-borderColor pl-3 relative">
                <div className="absolute -left-1.5 top-1 w-2.5 h-2.5 rounded-full bg-bgSecondary border border-borderColor flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-accentColor" />
                </div>
                <div className="flex flex-col">
                  <span className="text-textPrimary/80 font-bold">{event.text}</span>
                  <span className="text-[9px] text-textSecondary/50 mt-0.5">{event.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {toastMessage && (
        <Toast 
          message={toastMessage} 
          type="success" 
          onClose={() => setToastMessage('')} 
        />
      )}
    </div>
  );
}
