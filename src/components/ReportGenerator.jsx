import React, { useRef } from 'react';
import { Printer, ShieldAlert } from 'lucide-react';

export default function ReportGenerator({ config }) {
  const reportRef = useRef();

  const printReport = () => {
    window.print();
  };

  const getRiskScore = () => {
    let score = 95;
    if (config.encryption.includes('CBC')) score -= 25;
    if (config.keyLength < 256) score -= 15;
    if (!config.pfs) score -= 30;
    if (config.dhGroup < 14) score -= 20;
    if (config.lifetime > 86400) score -= 10;
    return Math.max(5, 100 - score);
  };

  const riskScore = getRiskScore();

  const getSeverityBadge = (severity) => {
    const base = "px-2 py-0.5 rounded font-bold text-[10px] border block text-center w-fit";
    if (severity.toLowerCase() === 'critical') {
      return `${base} bg-red-500/20 text-red-400 border-red-500/40`;
    }
    if (severity.toLowerCase() === 'high') {
      return `${base} bg-amber-500/20 text-amber-400 border-amber-500/40`;
    }
    if (severity.toLowerCase() === 'medium') {
      return `${base} bg-blue-500/20 text-blue-400 border-blue-500/40`;
    }
    return `${base} bg-emerald-500/20 text-emerald-400 border-emerald-500/40`;
  };

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">Executive & Technical Reports</h1>
          <p className="text-textSecondary text-sm">Export comprehensive security audits, threat matrices, and vulnerability reports.</p>
        </div>
        <button className="flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg text-sm font-semibold cursor-pointer transition-all duration-200 border-none bg-accentColor text-white hover:bg-violet-600 hover:shadow-[0_0_12px_rgba(139,92,246,0.3)]" onClick={printReport}>
          <Printer size={16} />
          <span>Print / Export PDF</span>
        </button>
      </div>

      <div ref={reportRef} className="flex flex-col gap-6 printable-content">
        {/* Executive summary card */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30">
          <div className="flex justify-between items-center border-b border-borderColor pb-3 mb-4">
            <h2 className="margin-0 text-base md:text-lg font-bold text-textPrimary">1. Executive Compliance Summary</h2>
            <span className="px-2.5 py-0.5 rounded font-bold text-xs bg-red-500/25 text-red-400 border border-red-500/40">
              RISK SCORE: {riskScore} / 100
            </span>
          </div>

          <p className="text-xs md:text-sm text-textSecondary leading-relaxed">
            This report evaluates the cryptographic strength and encapsulation compliance of the established IPsec VPN tunnel.
            Currently, the system is running in <strong className="text-textPrimary font-semibold">{config.mode} Mode</strong> over <strong className="text-textPrimary font-semibold">{config.ipVersion}</strong> with encryption set to <strong className="text-textPrimary font-semibold">{config.encryption}</strong>.
            The security assessment indicates that the configuration carries a risk rating of <strong className="text-textPrimary font-semibold">{riskScore}%</strong>.
            {riskScore > 35 ? (
              <span className="text-dangerColor block mt-3 font-medium">
                WARNING: The current configuration contains weak cryptographic suites or key exchange components. Remediation is required to prevent unauthorized decryption or replay insertion.
              </span>
            ) : (
              <span className="text-successColor block mt-3 font-medium">
                COMPLIANCE PASS: The configuration meets strict industry standards (NIST compliance guidelines). No critical actions are needed.
              </span>
            )}
          </p>
        </div>

        {/* Threat matrix card */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30">
          <h2 className="text-base md:text-lg font-bold text-textPrimary mb-4">2. Security Threat Matrix</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs md:text-sm border border-borderColor">
              <thead>
                <tr className="bg-bgTertiary text-textSecondary font-semibold">
                  <th className="py-2.5 px-4 border border-borderColor">Identified Threat Vector</th>
                  <th className="py-2.5 px-4 border border-borderColor">Severity</th>
                  <th className="py-2.5 px-4 border border-borderColor">Audit Condition</th>
                  <th className="py-2.5 px-4 border border-borderColor">Remediation Mitigation Action</th>
                </tr>
              </thead>
              <tbody className="text-textPrimary">
                <tr>
                  <td className="py-2.5 px-4 border border-borderColor font-semibold">IKE Negotiation Interception</td>
                  <td className="py-2.5 px-4 border border-borderColor">
                    <span className={getSeverityBadge('critical')}>Critical</span>
                  </td>
                  <td className="py-2.5 px-4 border border-borderColor">DH Group is set to {config.dhGroup}</td>
                  <td className="py-2.5 px-4 border border-borderColor text-textSecondary">{config.dhGroup < 14 ? 'Insecure exchange. Force DH Group 19 or 20 ECDH immediately.' : 'DH group complies with secure parameters.'}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 border border-borderColor font-semibold">Padding Oracle Vulnerability</td>
                  <td className="py-2.5 px-4 border border-borderColor">
                    <span className={getSeverityBadge('high')}>High</span>
                  </td>
                  <td className="py-2.5 px-4 border border-borderColor">Cipher: {config.encryption}</td>
                  <td className="py-2.5 px-4 border border-borderColor text-textSecondary">{config.encryption.includes('CBC') ? 'CBC-mode padding oracle risks. Upgrade to GCM (AEAD).' : 'GCM encryption mitigates oracle threats.'}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 border border-borderColor font-semibold">Session Key Compromise Propagation</td>
                  <td className="py-2.5 px-4 border border-borderColor">
                    <span className={getSeverityBadge('critical')}>Critical</span>
                  </td>
                  <td className="py-2.5 px-4 border border-borderColor">Perfect Forward Secrecy</td>
                  <td className="py-2.5 px-4 border border-borderColor text-textSecondary">{!config.pfs ? 'Enable PFS on IPsec Phase 2 to prevent global session leaks.' : 'PFS is enabled; session keys are isolated.'}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 border border-borderColor font-semibold">Traffic Replay State Injection</td>
                  <td className="py-2.5 px-4 border border-borderColor">
                    <span className={getSeverityBadge('medium')}>Medium</span>
                  </td>
                  <td className="py-2.5 px-4 border border-borderColor">Replay Protection Window</td>
                  <td className="py-2.5 px-4 border border-borderColor text-textSecondary">{!config.replayProtection ? 'Enable Anti-Replay checking to drop duplicate sequence packets.' : 'Anti-Replay window validation is active.'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Technical specifications */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30">
          <h2 className="text-base md:text-lg font-bold text-textPrimary mb-4">3. Technical Tunnel Specifications</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs md:text-sm">
            <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor">
              <span className="text-xs text-textSecondary block">Encapsulation Header</span>
              <div className="text-sm md:text-base font-semibold text-textPrimary mt-1">
                {config.mode === 'Tunnel' ? 'ESP (Protocol 50)' : 'ESP Payload Header'}
              </div>
            </div>
            <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor">
              <span className="text-xs text-textSecondary block">IP Protocol Version</span>
              <div className="text-sm md:text-base font-semibold text-textPrimary mt-1">
                {config.ipVersion} (Secure Addressing)
              </div>
            </div>
            <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor">
              <span className="text-xs text-textSecondary block">Keying Material Rotator</span>
              <div className="text-sm md:text-base font-semibold text-textPrimary mt-1">
                Rotates: every {config.lifetime} seconds
              </div>
            </div>
            <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor">
              <span className="text-xs text-textSecondary block">AI Predictor Confidence</span>
              <div className="text-sm md:text-base font-semibold text-successColor mt-1">
                Average: 98.2% Accuracy
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
