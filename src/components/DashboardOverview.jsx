import React from 'react';
import { Shield, ShieldAlert, Cpu, Activity, Lock, ArrowRight, Radio } from 'lucide-react';

export default function DashboardOverview({ config, stats, setActiveTab, onAddPackets }) {
  // Compute security index
  const getRiskScore = () => {
    let score = 95; // start with max health
    if (config.encryption.includes('CBC')) score -= 25; // CBC has padding oracle vulnerabilities compared to GCM
    if (config.keyLength < 256) score -= 15; // smaller keys are weaker
    if (!config.pfs) score -= 30; // PFS disabled is a high compliance risk
    if (config.dhGroup < 14) score -= 20; // weak DH group
    if (config.lifetime > 86400) score -= 10; // long key lifetime increases risk
    return Math.max(5, 100 - score); // return risk score (inverse of health)
  };

  const riskScore = getRiskScore();
  const getRiskLevel = (score) => {
    if (score < 25) return { text: 'Low Risk', color: 'text-successColor', stroke: '#10b981' };
    if (score < 55) return { text: 'Medium Risk', color: 'text-warningColor', stroke: '#f59e0b' };
    return { text: 'High Vulnerability', color: 'text-dangerColor', stroke: '#ef4444' };
  };

  const riskLevel = getRiskLevel(riskScore);

  // SVG Gauge calculations
  const radius = 70;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (riskScore / 100) * circumference;

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">Security Dashboard</h1>
          <p className="text-textSecondary text-sm">Real-time VPN environment status, AI flow prediction, and cryptographic auditing.</p>
        </div>
        <button className="flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg text-sm font-semibold cursor-pointer transition-all duration-200 border-none bg-accentColor text-white hover:bg-violet-600 hover:shadow-[0_0_12px_rgba(139,92,246,0.3)]" onClick={onAddPackets}>
          <Radio size={16} />
          <span>Simulate Traffic Stream</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30 relative overflow-hidden">
          <div className="flex items-center gap-2 font-semibold text-textPrimary mb-3">
            <Lock size={18} className="text-accentColor" />
            <span>Active Configurations</span>
          </div>
          <div className="text-3xl font-extrabold mb-1 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">{config.mode} / {config.ipVersion}</div>
          <div className="text-xs text-textSecondary">
            Suite: <span className="text-textPrimary font-semibold">{config.encryption}</span>
          </div>
        </div>

        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30 relative overflow-hidden">
          <div className="flex items-center gap-2 font-semibold text-textPrimary mb-3">
            <Activity size={18} className="text-successColor" />
            <span>Captured Packets</span>
          </div>
          <div className="text-3xl font-extrabold mb-1 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">{stats.capturedPacketsCount}</div>
          <div className="text-xs text-textSecondary">
            Buffer: <span className="text-textPrimary font-semibold">Wireshark-compatible PCAP</span>
          </div>
        </div>

        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30 relative overflow-hidden">
          <div className="flex items-center gap-2 font-semibold text-textPrimary mb-3">
            <Cpu size={18} className="text-warningColor" />
            <span>AI Identification Model</span>
          </div>
          <div className="text-3xl font-extrabold mb-1 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">{stats.aiModelStatus.includes('Inference') ? 'Model Decoded' : 'Ready'}</div>
          <div className="text-xs text-textSecondary">
            Active: <span className="text-textPrimary font-semibold">Inside-ESP Traffic Predictor</span>
          </div>
        </div>
      </div>

      {/* Visual Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Risk Score Dial Card */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30 flex flex-col items-center justify-center text-center">
          <h3 className="flex items-center gap-2 font-semibold text-textPrimary mb-4 justify-center w-full">
            <ShieldAlert size={18} style={{ color: riskLevel.stroke }} />
            <span>Security Assessment Index</span>
          </h3>

          <div className="flex justify-center items-center relative w-full h-[180px]">
            <svg className="transform -rotate-90" width="180" height="180">
              {/* Background Circle */}
              <circle
                cx="90"
                cy="90"
                r={radius}
                fill="transparent"
                stroke="#1f2937"
                strokeWidth={strokeWidth}
              />
              {/* Foreground Indicator */}
              <circle
                cx="90"
                cy="90"
                r={radius}
                fill="transparent"
                stroke={riskLevel.stroke}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-700 ease-in-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-textPrimary leading-none">{riskScore}</span>
              <span className="text-[10px] text-textSecondary uppercase tracking-wider mt-1">Risk Index</span>
            </div>
          </div>

          <div className="mt-4">
            <span className={`text-lg font-bold ${riskLevel.color}`}>{riskLevel.text}</span>
            <p className="text-xs text-textSecondary mt-1 px-4">
              Audited against IETF RFC 8221, NIST compliance frameworks.
            </p>
          </div>
        </div>

        {/* Live Status and Audit Check Summary */}
        <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <span className="flex items-center gap-2 font-semibold text-textPrimary">
                <Shield size={18} className="text-accentColor" />
                <span>Active Tunnel Compliance Details</span>
              </span>
              <button 
                onClick={() => setActiveTab('auditor')} 
                className="bg-transparent border-none text-accentColor cursor-pointer flex items-center gap-1 text-sm hover:underline"
              >
                <span>Full Audit</span>
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor">
                <span className="text-xs text-textSecondary block">DH Exchange Mode</span>
                <p className="text-sm font-semibold text-textPrimary mt-1">
                  Group {config.dhGroup} ({config.dhGroup >= 19 ? 'ECDH Elliptic' : 'MODP Diffie-Hellman'})
                </p>
              </div>
              <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor">
                <span className="text-xs text-textSecondary block">Perfect Forward Secrecy</span>
                <p className={`text-sm font-semibold mt-1 ${config.pfs ? 'text-successColor' : 'text-dangerColor'}`}>
                  {config.pfs ? 'PFS Enabled' : 'PFS Disabled (Vulnerable)'}
                </p>
              </div>
              <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor">
                <span className="text-xs text-textSecondary block">Payload Cipher Suite</span>
                <p className="text-sm font-semibold text-textPrimary mt-1">
                  {config.encryption}
                </p>
              </div>
              <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor">
                <span className="text-xs text-textSecondary block">Simulated User Flows</span>
                <p className="text-sm font-semibold text-textPrimary mt-1">
                  {config.trafficProfile} Traffic
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-borderColor pt-4 mt-6 flex justify-between items-center text-sm">
            <span className="text-textSecondary">Need to reconfigure security parameters?</span>
            <button className="flex items-center justify-center gap-2 py-1.5 px-4 rounded-lg text-xs font-semibold cursor-pointer transition-all border border-borderColor bg-bgTertiary text-textPrimary hover:bg-borderColor" onClick={() => setActiveTab('testbed')}>
              Configure VPN Testbed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
