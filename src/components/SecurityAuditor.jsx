import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, ShieldCheck, AlertTriangle, Info, Calendar, 
  Settings, Key, Filter, CheckCircle, RefreshCw, BarChart2, Server, Eye, FileText, ChevronRight 
} from 'lucide-react';

export default function SecurityAuditor({ config }) {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  // Selected finding state
  const [selectedFinding, setSelectedFinding] = useState(null);
  
  // Filter variables
  const [filterSeverity, setFilterSeverity] = useState('ALL');
  const [filterCategory, setFilterCategory] = useState('ALL');

  const securityScore = 87;

  // 1. Score Categories list
  const categories = [
    {
      name: 'Cryptographic Strength',
      score: 90,
      status: 'PASS',
      explanation: 'Uses strong baseline ciphers for encapsulation payloads.',
      evidence: `Cipher suite set to: ${config.encryption}`,
      recommendation: 'Ensure GCM modes are forced across all staging tunnels.'
    },
    {
      name: 'Configuration Compliance',
      score: 85,
      status: 'PASS',
      explanation: 'Tunnel configurations align with primary system baselines.',
      evidence: 'NAT traversals and interface setups compliant.',
      recommendation: 'Flushed settings should be audited periodically.'
    },
    {
      name: 'Replay Protection',
      score: 100,
      status: 'PASS',
      explanation: 'Anti-replay protection window size is configured.',
      evidence: `Anti-replay checked. Window size: ${config.replayProtection ? '64 frames' : 'Disabled'}`,
      recommendation: 'Keep anti-replay enabled to drop duplicate frames.'
    },
    {
      name: 'Perfect Forward Secrecy',
      score: config.pfs ? 100 : 0,
      status: config.pfs ? 'PASS' : 'FAIL',
      explanation: 'PFS isolates compromised session keys.',
      evidence: `PFS status: ${config.pfs ? 'Enabled (Group 19)' : 'Disabled (Vulnerable)'}`,
      recommendation: config.pfs ? 'PFS is active.' : 'Enable PFS immediately on phase 2 keys.'
    },
    {
      name: 'Key Lifetime',
      score: config.lifetime <= 28800 ? 95 : (config.lifetime <= 86400 ? 70 : 40),
      status: config.lifetime <= 28800 ? 'PASS' : 'WARN',
      explanation: 'Restricts lifetime of keys to limit cryptanalytic exposure.',
      evidence: `SA Lifetime: ${config.lifetime} seconds`,
      recommendation: 'Maintain SA lifetime limits below 28800s.'
    },
    {
      name: 'Metadata Exposure',
      score: 70,
      status: 'WARN',
      explanation: 'Obfuscated tunnels leak packet size structures.',
      evidence: 'AI Classifier identified WhatsApp flow signatures (94.5% conf).',
      recommendation: 'Enable traffic padding payload checks to mitigate timing side-channels.'
    }
  ];

  // 2. Findings catalog (CVSS-like metadata structure)
  const findings = [
    {
      id: 'SEC-001',
      severity: 'CRITICAL',
      score: 9.8,
      title: 'Vulnerable MODP Diffie-Hellman Group',
      desc: 'The testbed is configured with DH Group 5 (1536-bit), which is vulnerable to logjam cryptanalytic attacks.',
      affectedConfig: `DH Group: Group ${config.dhGroup}`,
      evidence: 'Phase 1 KE exchange matches MODP-1536 algorithms.',
      risk: 'Attackers can intercept and decrypt session key agreements.',
      recommendation: 'Update DH exchange configuration to Group 19 (ECDH-256) or Group 20.',
      references: 'NIST SP 800-77 Section 4.1, CVE-2015-4000',
      status: 'Open'
    },
    {
      id: 'SEC-002',
      severity: 'HIGH',
      score: 8.4,
      title: 'Disabled Perfect Forward Secrecy (PFS)',
      desc: 'Perfect Forward Secrecy is disabled. Phase 2 session keys reuse Phase 1 keying materials.',
      affectedConfig: 'PFS: Disabled',
      evidence: 'Phase 2 CREATE_CHILD_SA exchange lacks KE payload.',
      risk: 'Compromise of the long-term master private key exposes all past captured VPN sessions.',
      recommendation: 'Enable PFS in the IPsec tunnel parameters.',
      references: 'RFC 7296 Section 1.3, NIST SP 800-77',
      status: 'Open'
    },
    {
      id: 'SEC-003',
      severity: 'MEDIUM',
      score: 6.2,
      title: 'Extended Security Association Lifetime',
      desc: 'SA lifetime exceeds standard 8-hour limits, exposing keys to extended collection loops.',
      affectedConfig: `Lifetime: ${config.lifetime}s`,
      evidence: 'Rotator interval matches legacy timeouts.',
      risk: 'Longer key lifetimes increase brute-force attack parameters.',
      recommendation: 'Restrict SA lifetime configuration to 28800 seconds.',
      references: 'RFC 8221 baseline standards',
      status: 'Open'
    },
    {
      id: 'SEC-004',
      severity: 'LOW',
      score: 3.1,
      title: 'Side-Channel Traffic Profile Leakage',
      desc: 'Tunnel packet size distributions leak the classification of application traffic.',
      affectedConfig: 'Obfuscation padding: Disabled',
      evidence: 'LSTM classifier predicted VoIP payloads with 94.5% confidence.',
      risk: 'Eavesdroppers can infer user behaviors (e.g. active voice calling).',
      recommendation: 'Apply ESP padding structures to mask packet lengths.',
      references: 'RFC 4303 Section 2.7',
      status: 'Open'
    },
    {
      id: 'SEC-005',
      severity: 'INFO',
      score: 1.2,
      title: 'IPv6 Addressing Stack Configured',
      desc: 'The testbed is configured with IPv6 support.',
      affectedConfig: `Addressing: ${config.ipVersion}`,
      evidence: 'Trace logs show IPv6 network namespaces.',
      risk: 'None. Recommended for next-gen compatibility.',
      recommendation: 'Maintain IPv6 addressing configurations.',
      references: 'RFC 8221, RFC 4301',
      status: 'Resolved'
    }
  ];

  const getSeverityColor = (sev) => {
    switch(sev.toUpperCase()) {
      case 'CRITICAL': return 'bg-red-500/20 text-red-400 border-red-500/40';
      case 'HIGH': return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      case 'MEDIUM': return 'bg-blue-500/20 text-blue-400 border-blue-500/40';
      case 'LOW': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/40';
    }
  };

  const getStatusBadge = (status) => {
    const base = "px-2 py-0.5 rounded font-bold text-[9px] border";
    return status === 'PASS' 
      ? `${base} bg-successColor/10 text-successColor border-successColor/20` 
      : `${base} bg-warningColor/10 text-warningColor border-warningColor/20`;
  };

  const filteredFindings = findings.filter(f => {
    const matchesSev = filterSeverity === 'ALL' || f.severity === filterSeverity;
    return matchesSev;
  });

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
      
      {/* Simulation sandbox warning banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">SIMULATED AUDITING ENGINE</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            Vulnerability assessments and security ratings represent synthesized compliance analyses on sandbox parameters. Actual hardware gateway sweeps are currently mock-isolated.
          </p>
        </div>
      </div>

      {/* Header and Route Selector Tab Panels */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">Security Assessment</h1>
          <p className="text-textSecondary text-sm">Automated cryptographic and compliance auditing console.</p>
        </div>
      </div>

      {/* Subroutes Tab Selection */}
      <div className="flex flex-wrap border-b border-borderColor gap-2">
        <button 
          onClick={() => navigate('/dashboard/security')}
          className={`py-2 px-4 text-xs font-bold border-b-2 cursor-pointer transition-all ${
            path === '/dashboard/security' ? 'border-accentColor text-textPrimary' : 'border-transparent text-textSecondary hover:text-textPrimary'
          }`}
        >
          Overview Diagnostics
        </button>
        <button 
          onClick={() => navigate('/dashboard/security/findings')}
          className={`py-2 px-4 text-xs font-bold border-b-2 cursor-pointer transition-all ${
            path.includes('findings') ? 'border-accentColor text-textPrimary' : 'border-transparent text-textSecondary hover:text-textPrimary'
          }`}
        >
          Vulnerability Findings ({findings.length})
        </button>
        <button 
          onClick={() => navigate('/dashboard/security/cryptography')}
          className={`py-2 px-4 text-xs font-bold border-b-2 cursor-pointer transition-all ${
            path.includes('cryptography') ? 'border-accentColor text-textPrimary' : 'border-transparent text-textSecondary hover:text-textPrimary'
          }`}
        >
          Cryptographic Strength
        </button>
        <button 
          onClick={() => navigate('/dashboard/security/replay')}
          className={`py-2 px-4 text-xs font-bold border-b-2 cursor-pointer transition-all ${
            path.includes('replay') ? 'border-accentColor text-textPrimary' : 'border-transparent text-textSecondary hover:text-textPrimary'
          }`}
        >
          Replay Protection
        </button>
        <button 
          onClick={() => navigate('/dashboard/security/metadata')}
          className={`py-2 px-4 text-xs font-bold border-b-2 cursor-pointer transition-all ${
            path.includes('metadata') ? 'border-accentColor text-textPrimary' : 'border-transparent text-textSecondary hover:text-textPrimary'
          }`}
        >
          Metadata Exposure
        </button>
      </div>

      {/* ----------------------------------------------------
          ROUTE 1: Security Assessment Overview
          ---------------------------------------------------- */}
      {path === '/dashboard/security' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          {/* Circular Score Gauge & Posture Timeline */}
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col gap-6 items-center justify-between text-center shadow-xl">
            <div>
              <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-5">Compliance Index</h3>
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="transform -rotate-90" width="140" height="140">
                  <circle cx="70" cy="70" r="60" fill="transparent" stroke="#1f2937" strokeWidth="8" />
                  <circle 
                    cx="70" 
                    cy="70" 
                    r="60" 
                    fill="transparent" 
                    stroke="#10b981" 
                    strokeWidth="8" 
                    strokeDasharray="376.99" 
                    strokeDashoffset="49.00" // 87% filled
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-extrabold text-textPrimary leading-none">{securityScore}</span>
                  <span className="text-[10px] text-successColor font-bold uppercase mt-0.5 tracking-wider">A- Grade</span>
                </div>
              </div>
            </div>

            {/* Score timeline graph */}
            <div className="w-full text-left border-t border-borderColor pt-4 mt-2">
              <span className="text-[9px] uppercase font-bold text-textSecondary/70 block mb-3">Security Posture Timeline</span>
              <div className="h-20 w-full bg-bgTertiary/30 border border-borderColor rounded-lg relative overflow-hidden flex items-end p-1">
                <svg className="w-full h-full absolute inset-0" viewBox="0 0 300 100" preserveAspectRatio="none">
                  <polyline fill="none" stroke="#6366f1" strokeWidth="2" points="10,80 50,75 90,82 130,60 170,40 210,38 250,22 290,15" />
                </svg>
                <div className="absolute top-1 left-2 text-[8px] font-mono text-textSecondary/50">Score progression sweep</div>
              </div>
            </div>
          </div>

          {/* Categories details grid */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((cat, idx) => (
              <div key={idx} className="bg-bgSecondary border border-borderColor rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <strong className="text-xs font-bold text-textPrimary">{cat.name}</strong>
                    <span className={getStatusBadge(cat.status)}>{cat.status}</span>
                  </div>
                  <p className="text-[11px] text-textSecondary mb-3">{cat.explanation}</p>
                </div>
                <div className="border-t border-borderColor/40 pt-2 font-mono text-[9px] text-textSecondary/80">
                  <span className="text-textPrimary font-semibold block mb-0.5">Evidence:</span>
                  {cat.evidence}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          ROUTE 2: Vulnerability Findings Catalog (/security/findings)
          ---------------------------------------------------- */}
      {path.includes('findings') && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          {/* Findings Table List */}
          <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl overflow-hidden flex flex-col shadow-xl">
            {/* Filter selectors */}
            <div className="p-4 border-b border-borderColor flex justify-end gap-3 flex-wrap">
              <div className="flex items-center gap-1.5 bg-bgTertiary border border-borderColor rounded-lg py-1 px-2.5 text-[10px] font-bold text-textPrimary">
                <Filter size={11} className="text-accentColor" />
                <select 
                  value={filterSeverity} 
                  onChange={(e) => setFilterSeverity(e.target.value)}
                  className="bg-transparent border-none outline-none text-textPrimary text-[10px] font-bold cursor-pointer"
                >
                  <option value="ALL">All Severities</option>
                  <option value="CRITICAL">Critical Only</option>
                  <option value="HIGH">High Only</option>
                  <option value="MEDIUM">Medium Only</option>
                  <option value="LOW">Low Only</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-bgTertiary text-textSecondary font-semibold border-b border-borderColor">
                    <th className="py-2.5 px-4">ID</th>
                    <th className="py-2.5 px-4">Severity Score</th>
                    <th className="py-2.5 px-4">Finding Title</th>
                    <th className="py-2.5 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="text-textPrimary font-mono">
                  {filteredFindings.map(f => (
                    <tr 
                      key={f.id} 
                      className={`border-b border-borderColor hover:bg-bgTertiary/30 transition-colors cursor-pointer ${
                        selectedFinding?.id === f.id ? 'bg-accentColor/5' : ''
                      }`}
                      onClick={() => setSelectedFinding(f)}
                    >
                      <td className="py-2.5 px-4 font-bold">{f.id}</td>
                      <td className="py-2.5 px-4 font-sans">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${getSeverityColor(f.severity)}`}>
                          {f.severity} ({f.score})
                        </span>
                      </td>
                      <td className="py-2.5 px-4 font-sans font-semibold">{f.title}</td>
                      <td className="py-2.5 px-4 font-sans text-textSecondary">{f.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Side pane: detail drawer of selected finding */}
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 overflow-y-auto flex flex-col gap-4 shadow-xl">
            {selectedFinding ? (
              <>
                <div className="flex justify-between items-start border-b border-borderColor pb-3 mb-1">
                  <div>
                    <h3 className="font-bold text-xs text-textPrimary">{selectedFinding.title}</h3>
                    <span className="text-[10px] text-textSecondary/50 font-mono">Reference ID: {selectedFinding.id}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${getSeverityColor(selectedFinding.severity)}`}>
                    CVSS {selectedFinding.score}
                  </span>
                </div>

                <div className="flex flex-col gap-3.5 text-xs text-textSecondary leading-relaxed">
                  <div>
                    <strong className="text-textPrimary block mb-1">Audit Description</strong>
                    <p className="text-[11px]">{selectedFinding.desc}</p>
                  </div>
                  <div>
                    <strong className="text-textPrimary block mb-1 font-mono">Affected configuration</strong>
                    <pre className="bg-bgPrimary p-2 border border-borderColor rounded font-mono text-[10px] text-textPrimary">
                      {selectedFinding.affectedConfig}
                    </pre>
                  </div>
                  <div>
                    <strong className="text-textPrimary block mb-1">Cryptographic Evidence</strong>
                    <p className="text-[11px] font-mono bg-bgPrimary p-2 border border-borderColor rounded">{selectedFinding.evidence}</p>
                  </div>
                  <div>
                    <strong className="text-textPrimary block mb-1">Remediation Recommendation</strong>
                    <p className="text-[11px] text-textPrimary">{selectedFinding.recommendation}</p>
                  </div>
                  <div className="border-t border-borderColor pt-3 mt-1 font-mono text-[9px]">
                    <span className="text-textSecondary/50 block">External references:</span>
                    {selectedFinding.references}
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-16 text-textSecondary">
                <ShieldCheck size={36} className="mx-auto mb-2 text-borderColor animate-pulse" />
                <p className="text-xs">Select a vulnerability finding entry from the catalog list to inspect description metrics, risk details, and remediation steps.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          ROUTE 3: Cryptographic Strength Section
          ---------------------------------------------------- */}
      {path.includes('cryptography') && (
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 animate-fade-in flex flex-col gap-4">
          <h3 className="font-bold text-sm text-textPrimary">Cryptographic Strength Assessment</h3>
          <p className="text-xs text-textSecondary mb-4">
            Audits the key agreement bit lengths, payload encryption algorithms, and hash constraints for cryptographic compliance.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor flex flex-col gap-2">
              <span className="text-textSecondary">Active Encryption Cipher</span>
              <strong className="text-textPrimary font-mono">{config.encryption} ({config.keyLength}-bit)</strong>
              <div className="text-[10px] text-successColor font-bold mt-1">Status: SECURE (NIST COMPLIANT)</div>
            </div>
            <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor flex flex-col gap-2">
              <span className="text-textSecondary">Active Diffie-Hellman Exchange</span>
              <strong className="text-textPrimary font-mono">Group {config.dhGroup} ({config.dhGroup >= 19 ? 'ECDH Elliptic' : 'MODP Legacy'})</strong>
              <div className={`text-[10px] font-bold mt-1 ${config.dhGroup >= 14 ? 'text-successColor' : 'text-dangerColor'}`}>
                Status: {config.dhGroup >= 14 ? 'SECURE' : 'INSECURE (UPGRADE REQUIRED)'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          ROUTE 4: Replay Protection Assessment
          ---------------------------------------------------- */}
      {path.includes('replay') && (
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 animate-fade-in flex flex-col gap-4">
          <h3 className="font-bold text-sm text-textPrimary">Replay Protection Assessment</h3>
          <p className="text-xs text-textSecondary mb-4">
            Evaluates the configuration of anti-replay sliding windows to prevent network packet insertion attacks.
          </p>
          <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor flex flex-col gap-2 text-xs">
            <span className="text-textSecondary">Sliding Window Window Validation</span>
            <strong className="text-textPrimary">Status: {config.replayProtection ? 'Active (64-frame sliding window)' : 'Disabled (Vulnerable)'}</strong>
            <p className="text-[10px] mt-1">
              {config.replayProtection 
                ? 'Sequence counters on ESP headers are audited dynamically. Duplicate frames are automatically dropped.' 
                : 'Warning: Gateway is vulnerable to session replay injection. Enable Anti-Replay window protection immediately.'}
            </p>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          ROUTE 5: Metadata Exposure Analysis
          ---------------------------------------------------- */}
      {path.includes('metadata') && (
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 animate-fade-in flex flex-col gap-4">
          <h3 className="font-bold text-sm text-textPrimary">Metadata Exposure & Obfuscation Analysis</h3>
          <p className="text-xs text-textSecondary mb-4">
            Audits side-channel parameters (such as packet size signatures and timing interval templates) to evaluate metadata leak risk.
          </p>
          <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor text-xs flex flex-col gap-2">
            <span className="text-textSecondary">Obfuscation / Padding Status</span>
            <strong className="text-textPrimary">Leaked parameters detected</strong>
            <p className="text-[11px] text-textSecondary mt-1 leading-relaxed">
              Diagnostic sweeps identified that VoIP traffic signatures are leaked due to distinct packet size clusters (fixed ~240 bytes). Apply custom padding profiles to hide packet sizes.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}


