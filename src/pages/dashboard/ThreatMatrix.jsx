import React, { useState } from 'react';
import { 
  ShieldAlert, Search, Filter, ArrowUpDown, ChevronDown, ChevronUp, 
  Info, CheckCircle, AlertTriangle, Key, Terminal, ArrowRight, Settings, Radio 
} from 'lucide-react';

export default function ThreatMatrix() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [sortField, setSortField] = useState('score');
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedThreat, setSelectedThreat] = useState(null);
  const [expandedRows, setExpandedRows] = useState({});

  const threatsData = [
    {
      id: 'THR-001',
      title: 'Weak DH Key Exchange Group',
      severity: 'Critical',
      score: 9.8,
      likelihood: 'High',
      impact: 'High',
      component: 'IKEv2 Key exchange',
      evidence: 'Phase 1 DH group negotiation matches MODP-1024 (Group 2).',
      mitigation: 'Enforce ECDH Group 19 (256-bit Elliptic curve) or higher.',
      status: 'Open',
      desc: 'Legacy Diffie-Hellman MODP groups are susceptible to logjam precomputation sweeps.',
      risk: 'Eavesdroppers can decrypt session key exchanges and monitor encrypted payloads.',
      references: 'NIST SP 800-77 Rev 1, CVE-2015-4000'
    },
    {
      id: 'THR-002',
      title: 'Disabled Perfect Forward Secrecy',
      severity: 'Critical',
      score: 9.0,
      likelihood: 'Medium',
      impact: 'High',
      component: 'ESP Phase 2',
      evidence: 'Phase 2 keys reuse master Phase 1 parameters without new exchange.',
      mitigation: 'Configure PFS enabled in the strongswan config (force CREATE_CHILD_SA keying).',
      status: 'Open',
      desc: 'Session keying reuse patterns compromise the integrity of past captured logs.',
      risk: 'Compromise of the gateway master private key exposes all past captured traffic.',
      references: 'RFC 7296 Section 1.3, NIST recommendations'
    },
    {
      id: 'THR-003',
      title: 'Replay Protection Inactive',
      severity: 'High',
      score: 8.2,
      likelihood: 'High',
      impact: 'Medium',
      component: 'ESP Decapsulation',
      evidence: 'Anti-replay sequence window validation checks are disabled.',
      mitigation: 'Activate anti-replay sliding window window counters.',
      status: 'Open',
      desc: 'Allows malicious actors to re-inject captured ESP frames to duplicate commands.',
      risk: 'Vulnerability to duplicate command execution or packet floods.',
      references: 'RFC 4303 Section 3.4.3'
    },
    {
      id: 'THR-004',
      title: 'Long SA Key rotation',
      severity: 'Medium',
      score: 6.5,
      likelihood: 'Low',
      impact: 'Medium',
      component: 'SA Rotation Daemon',
      evidence: 'Phase 2 key lifetime is configured to 86400s (24 hours).',
      mitigation: 'Restrict SA key lifetime limit to 28800s (8 hours).',
      status: 'Open',
      desc: 'Key lifespans that exceed 8 hours expose large byte totals to cryptographic sweeps.',
      risk: 'Increased duration for key brute-forcing and passive trace collections.',
      references: 'IETF RFC 8221 security guidelines'
    },
    {
      id: 'THR-005',
      title: 'Metadata Timing side-channels',
      severity: 'Low',
      score: 3.8,
      likelihood: 'High',
      impact: 'Low',
      component: 'ESP Encapsulation',
      evidence: 'Unpadded packets reveal flow intervals and timing spikes.',
      mitigation: 'Configure random ESP payload padding blocks.',
      status: 'Open',
      desc: 'Even encrypted frames leak traffic categories via packet timing histograms.',
      risk: 'Passive observers identify user behaviors (e.g. VoIP call sessions).',
      references: 'RFC 4303 Section 2.7, side-channel statistics'
    },
    {
      id: 'THR-006',
      title: 'IKEv1 Aggressive Mode Downgrades',
      severity: 'High',
      score: 7.8,
      likelihood: 'Low',
      impact: 'High',
      component: 'IKE Daemon',
      evidence: 'IKEv1 fallback policies active in phase 1.',
      mitigation: 'Force IKEv2-only negotiations on the gateway profile.',
      status: 'Mitigated',
      desc: 'Legacy IKEv1 aggressive mode exchanges transmit hashed credentials in the clear.',
      risk: 'Vulnerable to offline precomputation word dictionary breaks.',
      references: 'NIST compliance sections'
    },
    {
      id: 'THR-007',
      title: 'Configuration Drift Anomalies',
      severity: 'Medium',
      score: 5.4,
      likelihood: 'Medium',
      impact: 'Medium',
      component: 'Gateway Profiles',
      evidence: 'Staging parameters differ from primary baseline configurations.',
      mitigation: 'Establish automatic configuration compliance audits.',
      status: 'In Progress',
      desc: 'Unmanaged edits create silent vulnerabilities over time.',
      risk: 'Mismatched settings leak packets or drop connections.',
      references: 'SANS Critical Security Controls'
    },
    {
      id: 'THR-008',
      title: 'Unsupported AH Protocol use',
      severity: 'Low',
      score: 2.5,
      likelihood: 'Low',
      impact: 'Low',
      component: 'Encapsulation Layer',
      evidence: 'AH headers enabled on staging testbed policies.',
      mitigation: 'Decommission AH headers; use ESP for payload encryption and integrity.',
      status: 'Mitigated',
      desc: 'Authentication Headers do not encrypt payloads, leaking plain text through NAT paths.',
      risk: 'Payload data exposure across local routing nodes.',
      references: 'RFC 8221, RFC 4302'
    },
    {
      id: 'THR-009',
      title: 'Weak Pre-Shared Credentials',
      severity: 'High',
      score: 8.5,
      likelihood: 'Medium',
      impact: 'High',
      component: 'IKEv2 Authentication',
      evidence: 'Simulated pre-shared key (PSK) contains less than 16 characters.',
      mitigation: 'Mandate digital signatures (RSA-4096) or high-entropy credentials.',
      status: 'Open',
      desc: 'Low-entropy pre-shared keys are vulnerable to dictionary brute-forcing.',
      risk: 'Complete tunnel compromise via credentials hijacking.',
      references: 'NIST SP 800-77 Rev 1'
    },
    {
      id: 'THR-010',
      title: 'CBC Padding Oracle vulnerabilities',
      severity: 'Medium',
      score: 6.8,
      likelihood: 'Medium',
      impact: 'Medium',
      component: 'ESP Encryption',
      evidence: 'Cipher suite uses AES-CBC encryption without GCM validations.',
      mitigation: 'Upgrade configuration profiles to AES-GCM (AEAD ciphers).',
      status: 'Open',
      desc: 'CBC mode configurations are vulnerable to padding oracle attacks.',
      risk: 'Decryption of small segments of encrypted payloads.',
      references: 'CVE-2016-2107, RFC 8221'
    }
  ];

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const toggleRow = (id) => {
    setExpandedRows(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Perform filtering and sorting
  const filteredThreats = threatsData
    .filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            t.component.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSeverity = filterSeverity === 'ALL' || t.severity.toUpperCase() === filterSeverity;
      const matchesStatus = filterStatus === 'ALL' || t.status.replace(/\s+/g, '').toUpperCase() === filterStatus;
      return matchesSearch && matchesSeverity && matchesStatus;
    })
    .sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      
      if (typeof valA === 'string') {
        return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortAsc ? valA - valB : valB - valA;
    });

  // Risk matrix mapping coordinates (Likelihood vs Impact)
  const getCellThreats = (likelihood, impact) => {
    return threatsData.filter(t => t.likelihood === likelihood && t.impact === impact);
  };

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
      
      {/* Simulation Banner alert */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">LAB THREAT SIMULATION BUFFER</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            The Threat Matrix logs vulnerability vectors identified inside the laboratory network simulator. No real physical network scanning is currently active.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary">Vulnerability Threat Matrix</h1>
          <p className="text-xs text-textSecondary">Logs cryptographic weaknesses, configuration drift risks, and IKE negotiations vulnerabilities.</p>
        </div>
      </div>

      {/* Grid: 3x3 visual risk matrix and overview stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Visual Risk Matrix Grid (Likelihood vs Impact) */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 shadow-xl flex flex-col gap-3">
          <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider block mb-1">Visual Risk Matrix (Likelihood vs Impact)</span>
          
          <div className="grid grid-cols-4 gap-2 font-mono text-[9px] text-textSecondary">
            {/* Row 1: High Likelihood */}
            <div className="flex items-center justify-end pr-2 font-bold font-sans">High</div>
            <div className="h-16 rounded bg-yellow-500/10 border border-yellow-500/20 flex flex-col items-center justify-center p-1 text-center" title="Low Impact / High Likelihood">
              <span className="font-bold text-yellow-400">{getCellThreats('High', 'Low').length} Threats</span>
            </div>
            <div className="h-16 rounded bg-amber-500/15 border border-amber-500/30 flex flex-col items-center justify-center p-1 text-center">
              <span className="font-bold text-amber-400">{getCellThreats('High', 'Medium').length} Threats</span>
            </div>
            <div className="h-16 rounded bg-red-500/20 border border-red-500/40 flex flex-col items-center justify-center p-1 text-center">
              <span className="font-bold text-red-400">{getCellThreats('High', 'High').length} Threats</span>
            </div>

            {/* Row 2: Medium Likelihood */}
            <div className="flex items-center justify-end pr-2 font-bold font-sans">Medium</div>
            <div className="h-16 rounded bg-emerald-500/10 border border-emerald-500/20 flex flex-col items-center justify-center p-1 text-center">
              <span className="font-bold text-emerald-400">{getCellThreats('Medium', 'Low').length} Threats</span>
            </div>
            <div className="h-16 rounded bg-yellow-500/10 border border-yellow-500/20 flex flex-col items-center justify-center p-1 text-center">
              <span className="font-bold text-yellow-400">{getCellThreats('Medium', 'Medium').length} Threats</span>
            </div>
            <div className="h-16 rounded bg-amber-500/15 border border-amber-500/30 flex flex-col items-center justify-center p-1 text-center">
              <span className="font-bold text-amber-400">{getCellThreats('Medium', 'High').length} Threats</span>
            </div>

            {/* Row 3: Low Likelihood */}
            <div className="flex items-center justify-end pr-2 font-bold font-sans">Low</div>
            <div className="h-16 rounded bg-emerald-500/10 border border-emerald-500/20 flex flex-col items-center justify-center p-1 text-center">
              <span className="font-bold text-emerald-400">{getCellThreats('Low', 'Low').length} Threats</span>
            </div>
            <div className="h-16 rounded bg-emerald-500/10 border border-emerald-500/20 flex flex-col items-center justify-center p-1 text-center">
              <span className="font-bold text-emerald-400">{getCellThreats('Low', 'Medium').length} Threats</span>
            </div>
            <div className="h-16 rounded bg-yellow-500/10 border border-yellow-500/20 flex flex-col items-center justify-center p-1 text-center">
              <span className="font-bold text-yellow-400">{getCellThreats('Low', 'High').length} Threats</span>
            </div>

            {/* Legend bottom row */}
            <div />
            <div className="text-center font-bold font-sans pt-1">Low</div>
            <div className="text-center font-bold font-sans pt-1">Medium</div>
            <div className="text-center font-bold font-sans pt-1">High</div>
          </div>
          <div className="text-[9px] text-textSecondary text-center font-bold mt-1">Impact Axis &rarr;</div>
        </div>

        {/* Filters and search parameters */}
        <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl p-5 shadow-xl flex flex-col gap-4">
          <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider">Search Filters</span>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="flex flex-col gap-1">
              <label className="text-[9px] text-textSecondary uppercase font-bold">Severity Filter</label>
              <select 
                className="py-2 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary outline-none focus:border-accentColor"
                value={filterSeverity} 
                onChange={(e) => setFilterSeverity(e.target.value)}
              >
                <option value="ALL">All Severities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[9px] text-textSecondary uppercase font-bold">Status Filter</label>
              <select 
                className="py-2 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary outline-none focus:border-accentColor"
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="ALL">All Status</option>
                <option value="OPEN">Open</option>
                <option value="INPROGRESS">In Progress</option>
                <option value="MITIGATED">Mitigated</option>
              </select>
            </div>

            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-[9px] text-textSecondary uppercase font-bold">Search query</label>
              <div className="flex items-center gap-2 bg-bgTertiary border border-borderColor rounded-lg py-2 px-3">
                <Search size={13} className="text-textSecondary" />
                <input 
                  type="text" 
                  placeholder="Query threats, ciphers, or components..." 
                  className="bg-transparent border-none outline-none text-textPrimary text-xs focus:ring-0 w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main threats table and details pane */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table list */}
        <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="bg-bgTertiary text-textSecondary font-semibold border-b border-borderColor font-sans">
                  <th className="py-3 px-4 cursor-pointer hover:text-textPrimary" onClick={() => handleSort('title')}>
                    <div className="flex items-center gap-1">
                      <span>Threat Vector</span>
                      <ArrowUpDown size={11} />
                    </div>
                  </th>
                  <th className="py-3 px-4 cursor-pointer hover:text-textPrimary" onClick={() => handleSort('score')}>
                    <div className="flex items-center gap-1">
                      <span>Severity</span>
                      <ArrowUpDown size={11} />
                    </div>
                  </th>
                  <th className="py-3 px-4">Likelihood / Impact</th>
                  <th className="py-3 px-4">Affected Component</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="text-textPrimary font-mono text-[11px]">
                {filteredThreats.map(t => {
                  const isExpanded = !!expandedRows[t.id];
                  const severityBadge = t.severity === 'Critical' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                                        t.severity === 'High' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
                                        t.severity === 'Medium' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
                  return (
                    <React.Fragment key={t.id}>
                      <tr 
                        className={`border-b border-borderColor hover:bg-bgTertiary/30 transition-colors cursor-pointer ${
                          selectedThreat?.id === t.id ? 'bg-accentColor/5' : ''
                        }`}
                        onClick={() => setSelectedThreat(t)}
                      >
                        <td className="py-3 px-4 font-sans font-semibold flex items-center gap-1.5">
                          <button 
                            onClick={(e) => { e.stopPropagation(); toggleRow(t.id); }}
                            className="p-0.5 rounded hover:bg-bgTertiary text-textSecondary"
                          >
                            {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                          </button>
                          <span>{t.title}</span>
                        </td>
                        <td className="py-3 px-4 font-sans">
                          <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold border ${severityBadge}`}>
                            {t.severity} ({t.score})
                          </span>
                        </td>
                        <td className="py-3 px-4 font-sans text-textSecondary">{t.likelihood} / {t.impact}</td>
                        <td className="py-3 px-4 font-sans text-textSecondary">{t.component}</td>
                        <td className="py-3 px-4 font-sans text-textSecondary">{t.status}</td>
                      </tr>
                      {isExpanded && (
                        <tr className="bg-bgTertiary/20 border-b border-borderColor">
                          <td colSpan="5" className="p-4 font-sans text-xs text-textSecondary">
                            <div className="flex flex-col gap-2 leading-relaxed">
                              <div><strong className="text-textPrimary">Description:</strong> {t.desc}</div>
                              <div><strong className="text-textPrimary font-mono">Evidence Log:</strong> <code className="text-textPrimary font-mono">{t.evidence}</code></div>
                              <div><strong className="text-textPrimary">Mitigation Steps:</strong> {t.mitigation}</div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side detailed panel of selected threat */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 overflow-y-auto flex flex-col gap-4 shadow-xl h-fit">
          {selectedThreat ? (
            <>
              <div className="flex justify-between items-start border-b border-borderColor pb-3 mb-1">
                <div>
                  <h3 className="font-bold text-xs text-textPrimary leading-snug">{selectedThreat.title}</h3>
                  <span className="text-[10px] text-textSecondary/50 font-mono">Reference ID: {selectedThreat.id}</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] bg-red-500/10 border border-red-500/20 text-red-400 font-bold">
                  {selectedThreat.severity}
                </span>
              </div>

              <div className="flex flex-col gap-4 text-xs text-textSecondary leading-relaxed">
                <div>
                  <strong className="text-textPrimary block mb-1">Risk Assessment Details</strong>
                  <p className="text-[11px]">{selectedThreat.desc}</p>
                </div>

                <div className="grid grid-cols-2 gap-3.5 font-mono text-[9px] p-2.5 bg-bgTertiary rounded-lg border border-borderColor">
                  <div>
                    <span className="text-textSecondary/70 block">Likelihood</span>
                    <strong className="text-textPrimary">{selectedThreat.likelihood}</strong>
                  </div>
                  <div>
                    <span className="text-textSecondary/70 block">Impact</span>
                    <strong className="text-textPrimary">{selectedThreat.impact}</strong>
                  </div>
                </div>

                <div>
                  <strong className="text-textPrimary block mb-1">Detailed Remediation Recommendation</strong>
                  <p className="text-[11px] text-textPrimary">{selectedThreat.mitigation}</p>
                </div>

                <div className="border-t border-borderColor pt-3 mt-1 font-mono text-[9px]">
                  <span className="text-textSecondary/50 block">External references:</span>
                  {selectedThreat.references}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-16 text-textSecondary">
              <ShieldAlert size={36} className="mx-auto mb-2 text-borderColor animate-pulse" />
              <p className="text-xs">Select a threat vector entry from the matrix datatable to inspect details, impact metrics, and mitigation references.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
