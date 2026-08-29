import React, { useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  FileText, Plus, Printer, Trash2, Copy, Share2, Eye, Download, 
  Settings, CheckCircle, AlertTriangle, ShieldCheck, Radio, Server, Network, Brain 
} from 'lucide-react';
import Dialog from './common/Dialog';

export default function ReportGenerator({ config }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const reportRef = useRef();

  // Selected report databases
  const [reports, setReports] = useState([
    {
      id: 'rep-9f8',
      title: 'Gateway Cryptographic Audit Report',
      type: 'Executive',
      testbedName: 'Primary Gateway Audit Scope',
      created: '2026-08-29 23:30',
      riskScore: 87,
      pfsEnabled: true,
      encryption: 'AES-256-GCM',
      dhGroup: 19
    },
    {
      id: 'rep-4a7',
      title: 'Legacy Tunnel Vulnerability Scan',
      type: 'Technical',
      testbedName: 'Legacy Branch Connection',
      created: '2026-08-29 12:00',
      riskScore: 45,
      pfsEnabled: false,
      encryption: 'AES-128-CBC',
      dhGroup: 5
    }
  ]);

  // Wizard form data
  const [wizard, setWizard] = useState({
    project: 'proj-1',
    testbed: 'tb-9f8c',
    capture: 'cap-9f8',
    analysis: 'ai-1',
    assessment: 'sec-1',
    type: 'Both',
    title: 'Custom Audited Pipeline Report'
  });

  const getRiskColor = (score) => {
    if (score >= 85) return 'text-successColor bg-successColor/10 border-successColor/20';
    if (score >= 70) return 'text-warningColor bg-warningColor/10 border-warningColor/20';
    return 'text-dangerColor bg-dangerColor/10 border-dangerColor/20';
  };

  const handleCreateReport = (e) => {
    e.preventDefault();
    const repId = `rep-${Math.random().toString(16).substring(2, 5)}`;
    const newRep = {
      id: repId,
      title: wizard.title || 'Dynamic Audit Document',
      type: wizard.type,
      testbedName: wizard.testbed === 'tb-9f8c' ? 'Primary Gateway Audit Scope' : 'Legacy Branch Connection',
      created: new Date().toISOString().replace('T', ' ').substring(0, 16),
      riskScore: wizard.testbed === 'tb-9f8c' ? 87 : 45,
      pfsEnabled: wizard.testbed === 'tb-9f8c',
      encryption: wizard.testbed === 'tb-9f8c' ? 'AES-256-GCM' : 'AES-128-CBC',
      dhGroup: wizard.testbed === 'tb-9f8c' ? 19 : 5
    };
    setReports([newRep, ...reports]);
    navigate(`/dashboard/reports/${repId}`);
  };

  const handleDuplicate = (rep) => {
    const dupe = {
      ...rep,
      id: `rep-${Math.random().toString(16).substring(2, 5)}`,
      title: `${rep.title} (Copy)`,
      created: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setReports([...reports, dupe]);
  };

  const handleShare = () => {
    alert('Copied report preview link to clipboard! (Simulated link sharing)');
  };

  const printReport = () => {
    window.print();
  };

  // ----------------------------------------------------
  // ROUTE 1: Detailed Report Preview Panel
  // ----------------------------------------------------
  if (id) {
    const rep = reports.find(r => r.id === id) || reports[0];
    const showExec = rep.type === 'Executive' || rep.type === 'Both';
    const showTech = rep.type === 'Technical' || rep.type === 'Both';

    return (
      <div className="flex-1 p-6 md:p-8 max-w-[1000px] mx-auto w-full box-border flex flex-col gap-6 printable-container">
        
        {/* Back navigation buttons */}
        <div className="flex justify-between items-center no-print">
          <Link to="/dashboard/reports" className="text-xs text-accentColor hover:underline">← Back to reports repository</Link>
          <div className="flex gap-2">
            <button 
              onClick={printReport}
              className="py-1.5 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none shadow-[0_0_12px_rgba(99,102,241,0.2)]"
            >
              <Printer size={13} className="inline mr-1" />
              <span>Print / Export PDF</span>
            </button>
          </div>
        </div>

        {/* Printable report page body */}
        <div ref={reportRef} className="bg-bgSecondary border border-borderColor rounded-2xl p-8 shadow-2xl flex flex-col gap-8 text-xs md:text-sm printable-content">
          {/* Header cover letter format */}
          <div className="flex justify-between items-start border-b border-borderColor pb-5 flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <FileText size={22} className="text-accentColor" />
                <span className="font-extrabold text-lg text-textPrimary tracking-tight">CipherScope Compliance Report</span>
              </div>
              <span className="text-[10px] text-textSecondary font-mono uppercase tracking-widest block">AUDITOR NODE: CIPHERSCOPE AGENT | TEAM: new gen</span>
              <span className="text-[10px] text-textSecondary font-mono block mt-1">Generated: {rep.created} | Mapped Scope: {rep.testbedName}</span>
            </div>
            <div className={`px-3 py-1 rounded text-center border font-mono ${getRiskColor(rep.riskScore)}`}>
              <span className="text-[9px] uppercase tracking-wider text-textSecondary block font-sans">SECURITY SCORE</span>
              <strong className="text-lg font-extrabold">{rep.riskScore} / 100</strong>
            </div>
          </div>

          {/* SIMULATION MODE ALERT BANNER */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden no-print">
            <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
            <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={16} />
            <div>
              <h4 className="text-[10px] font-bold text-textPrimary uppercase tracking-wider">DEMONSTRATION DOCUMENT</h4>
              <p className="text-[9px] text-textSecondary leading-relaxed mt-0.5">
                This compliance document contains synthesized laboratory variables. Decryption of raw network packets has not been executed.
              </p>
            </div>
          </div>

          {/* EXECUTIVE REPORT SECTIONS */}
          {showExec && (
            <div className="flex flex-col gap-6">
              <div className="border-b border-borderColor pb-2">
                <h2 className="text-base font-extrabold text-textPrimary uppercase tracking-wider">I. Executive Summary</h2>
              </div>
              <p className="text-textSecondary leading-relaxed">
                This audit certifies that the evaluated laboratory VPN testbed gateway (associated scope: <strong className="text-textPrimary">{rep.testbedName}</strong>) has been scanned using machine learning sequence pattern models. Key lifetimes are rotation-compliant (28800s). Cryptographic ciphers utilize secure AEAD standards (<strong className="text-textPrimary">{rep.encryption}</strong>). Perfect Forward Secrecy is active, ensuring key isolation boundaries.
              </p>

              <div>
                <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">Overall Security Posture</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans text-center">
                  <div className="p-4 bg-bgTertiary border border-borderColor rounded-xl">
                    <span className="text-[9px] text-textSecondary uppercase font-bold block mb-1">Tunnel Encryption</span>
                    <strong className="text-successColor font-extrabold">SECURE ({rep.encryption})</strong>
                  </div>
                  <div className="p-4 bg-bgTertiary border border-borderColor rounded-xl">
                    <span className="text-[9px] text-textSecondary uppercase font-bold block mb-1">Key Agreement Group</span>
                    <strong className="text-successColor font-extrabold">SECURE (DH Group {rep.dhGroup})</strong>
                  </div>
                  <div className="p-4 bg-bgTertiary border border-borderColor rounded-xl">
                    <span className="text-[9px] text-textSecondary uppercase font-bold block mb-1">Perfect Forward Secrecy</span>
                    <strong className={`font-extrabold ${rep.pfsEnabled ? 'text-successColor' : 'text-dangerColor'}`}>
                      {rep.pfsEnabled ? 'ACTIVE' : 'VULNERABLE'}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Recommended executive actions */}
              <div>
                <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">Recommended Actions</h3>
                <ul className="list-disc pl-5 text-xs text-textSecondary flex flex-col gap-2 leading-relaxed">
                  <li>Mandate ECDH group 19 key agreements on all active phase 1 configurations.</li>
                  <li>Instate custom ESP padding blocks to mask side-channel packet size timings (VoIP leakage).</li>
                  <li>Enable sequence numbers replay windows checking across decapsulation modules.</li>
                </ul>
              </div>
            </div>
          )}

          {/* TECHNICAL REPORT SECTIONS */}
          {showTech && (
            <div className="flex flex-col gap-6 border-t border-borderColor pt-6 mt-4">
              <div className="border-b border-borderColor pb-2">
                <h2 className="text-base font-extrabold text-textPrimary uppercase tracking-wider">II. Technical Deep-Dive & Logs</h2>
              </div>

              {/* Configurations parameters */}
              <div>
                <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">Tunnel Parameters Codeblock</h3>
                <pre className="bg-bgPrimary p-4 border border-borderColor rounded-lg text-[9px] font-mono text-emerald-400 overflow-x-auto leading-relaxed max-h-40">
{`# Generated ipsec.conf for compliance checking
conn audited-scope
    authby=secret
    left=192.168.1.100
    leftsubnet=192.168.1.0/24
    right=10.0.0.2
    rightsubnet=10.0.0.0/24
    ike=ikev2-${rep.encryption.toLowerCase().includes('gcm') ? 'aes256gcm16' : 'aes256'}-sha256-modp${rep.dhGroup}!
    esp=${rep.encryption.toLowerCase().includes('gcm') ? 'aes256gcm16' : 'aes256'}-sha256!
    keylife=28800s
    dpdaction=restart
    auto=start`}
                </pre>
              </div>

              {/* Metric tables */}
              <div>
                <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">Audit Checklist Details</h3>
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-bgTertiary text-textSecondary font-semibold border-b border-borderColor">
                      <th className="py-2.5 px-3">Audit Metric Target</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3">Evidence Captured</th>
                    </tr>
                  </thead>
                  <tbody className="text-textPrimary font-mono">
                    <tr className="border-b border-borderColor/40">
                      <td className="py-2 px-3 font-sans">IKE Version Checker</td>
                      <td className="py-2 px-3"><span className="text-successColor font-bold">PASS</span></td>
                      <td className="py-2 px-3">IKEv2 (RFC 7296) verified.</td>
                    </tr>
                    <tr className="border-b border-borderColor/40">
                      <td className="py-2 px-3 font-sans">Sequence Anti-Replay</td>
                      <td className="py-2 px-3"><span className="text-successColor font-bold">PASS</span></td>
                      <td className="py-2 px-3">64-frame counter window active.</td>
                    </tr>
                    <tr className="border-b border-borderColor/40">
                      <td className="py-2 px-3 font-sans">Metadata timing check</td>
                      <td className="py-2 px-3"><span className="text-warningColor font-bold">WARN</span></td>
                      <td className="py-2 px-3">VoIP RTP flow leaked via size signatures.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Signoff */}
          <div className="border-t border-borderColor pt-6 mt-6 flex justify-between items-center text-[10px] text-textSecondary font-mono uppercase">
            <span>ISSUED BY: CIPHERSCOPE SOC STACK</span>
            <span>VERIFIED: NIST SP 800-77 REVISION 1</span>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // ROUTE 2: Report Generation Wizard (/reports/generate)
  // ----------------------------------------------------
  if (location.pathname.includes('generate')) {
    return (
      <div className="flex-1 p-6 md:p-8 max-w-[650px] mx-auto w-full box-border flex flex-col gap-6">
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-2xl flex flex-col gap-5">
          <div className="border-b border-borderColor pb-3 mb-2">
            <h1 className="text-lg font-bold text-textPrimary">Generate Audit Document</h1>
            <p className="text-xs text-textSecondary">Select pipeline targets to compile a compliance report.</p>
          </div>

          <form onSubmit={handleCreateReport} className="flex flex-col gap-4 text-xs">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Report Title</label>
              <input 
                type="text" 
                className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor"
                placeholder="E.g. Monthly Gateway Audit"
                value={wizard.title}
                onChange={(e) => setWizard({ ...wizard, title: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">VPN Testbed Target</label>
                <select 
                  className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs cursor-pointer outline-none"
                  value={wizard.testbed}
                  onChange={(e) => setWizard({ ...wizard, testbed: e.target.value })}
                >
                  <option value="tb-9f8c">Primary Gateway Audit Scope</option>
                  <option value="tb-4a7b">Legacy Branch Connection</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Report Layout Type</label>
                <select 
                  className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs cursor-pointer outline-none"
                  value={wizard.type}
                  onChange={(e) => setWizard({ ...wizard, type: e.target.value })}
                >
                  <option value="Executive">Executive Summary Only</option>
                  <option value="Technical">Technical Specifications Only</option>
                  <option value="Both">Combined Compliance (Executive & Tech)</option>
                </select>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all border-none cursor-pointer mt-3"
            >
              Compile & Open Report Preview
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // ROUTE 3: Reports Repository List (/reports)
  // ----------------------------------------------------
  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
      
      {/* Simulation sandbox warning banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">REPORT EXPORT SIMULATION</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            Print commands route formatting to the local browser device print daemon. No physical data is transmitted to external corporate servers.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary">Reports Repository</h1>
          <p className="text-xs text-textSecondary">Generate, preview, or export printable technical compliance documents.</p>
        </div>
        <button 
          onClick={() => navigate('/dashboard/reports/generate')}
          className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none"
        >
          <Plus size={14} />
          <span>Compile New Report</span>
        </button>
      </div>

      {/* Reports Table database */}
      <div className="bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-bgTertiary text-textSecondary font-semibold border-b border-borderColor">
                <th className="py-3 px-4">Report ID</th>
                <th className="py-3 px-4">Document Title</th>
                <th className="py-3 px-4">Report Type</th>
                <th className="py-3 px-4">Targeted VPN Scope</th>
                <th className="py-3 px-4">Compiled Date</th>
                <th className="py-3 px-4">Post-Rating</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-textPrimary font-mono">
              {reports.map(r => (
                <tr key={r.id} className="border-b border-borderColor hover:bg-bgTertiary/30 transition-colors">
                  <td className="py-3 px-4 font-bold">{r.id}</td>
                  <td className="py-3 px-4 font-sans font-semibold text-accentColor hover:underline">
                    <Link to={`/dashboard/reports/${r.id}`}>{r.title}</Link>
                  </td>
                  <td className="py-3 px-4 font-sans">{r.type} Audit</td>
                  <td className="py-3 px-4 font-sans text-textSecondary">{r.testbedName}</td>
                  <td className="py-3 px-4">{r.created}</td>
                  <td className="py-3 px-4 font-sans">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      r.riskScore >= 80 ? 'text-successColor bg-successColor/10 border-successColor/20' : 'text-dangerColor bg-dangerColor/10 border-dangerColor/20'
                    }`}>
                      Grade {r.riskScore >= 80 ? 'A-' : 'C+'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-sans">
                    <button 
                      onClick={() => navigate(`/dashboard/reports/${r.id}`)}
                      className="p-1 text-textSecondary hover:text-accentColor transition-colors cursor-pointer bg-bgTertiary border border-borderColor rounded mr-1"
                      title="Preview Document"
                    >
                      <Eye size={12} />
                    </button>
                    <button 
                      onClick={() => handleDuplicate(r)}
                      className="p-1 text-textSecondary hover:text-textPrimary transition-colors cursor-pointer bg-bgTertiary border border-borderColor rounded mr-1"
                      title="Duplicate Report"
                    >
                      <Copy size={12} />
                    </button>
                    <button 
                      onClick={handleShare}
                      className="p-1 text-textSecondary hover:text-textPrimary transition-colors cursor-pointer bg-bgTertiary border border-borderColor rounded mr-1"
                      title="Share link"
                    >
                      <Share2 size={12} />
                    </button>
                    <button 
                      onClick={() => setReports(reports.filter(x => x.id !== r.id))}
                      className="p-1 text-textSecondary hover:text-dangerColor transition-colors cursor-pointer bg-bgTertiary border border-borderColor rounded"
                      title="Delete Report"
                    >
                      <Trash2 size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
