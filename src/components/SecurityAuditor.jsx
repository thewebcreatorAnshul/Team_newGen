import React from 'react';
import { ShieldCheck, ShieldAlert, AlertTriangle, CheckCircle, Info } from 'lucide-react';

export default function SecurityAuditor({ config }) {
  // Audit rules evaluation
  const auditRules = [
    {
      name: 'Perfect Forward Secrecy (PFS) Configuration',
      desc: 'Ensures compromised long-term keys do not compromise past session keys.',
      status: config.pfs ? 'PASS' : 'WARN',
      impact: 'High',
      recommendation: config.pfs 
        ? 'PFS is properly configured with ECDH key generation.' 
        : 'Enable PFS in IPsec phase 2 configurations to ensure session key isolation.'
    },
    {
      name: 'Cipher Suite Encryption Integrity',
      desc: 'Checks if cipher is authenticated encryption (AEAD) like GCM or legacy CBC.',
      status: config.encryption.includes('GCM') ? 'PASS' : 'WARN',
      impact: 'High',
      recommendation: config.encryption.includes('GCM')
        ? 'AES-GCM provides highly efficient authenticated encryption.'
        : 'CBC mode requires separate HMAC validation and is vulnerable to padding oracle attacks. Upgrade to GCM.'
    },
    {
      name: 'Diffie-Hellman Key Agreement Size',
      desc: 'Evaluates the cryptographic bit strength of the DH exchange group.',
      status: config.dhGroup >= 19 ? 'PASS' : (config.dhGroup >= 14 ? 'WARN' : 'FAIL'),
      impact: 'Critical',
      recommendation: config.dhGroup >= 19
        ? 'ECDH Elliptic curve groups (19+) provide modern high-speed security.'
        : (config.dhGroup >= 14 ? 'Group 14 is the minimum legacy baseline. Transition to ECDH group 19/20.' : 'Group is insecure (<2048-bit MODP). Upgrade immediately.')
    },
    {
      name: 'Anti-Replay Protection Window',
      desc: 'Protects the VPN gateway against duplicated IPsec packet attacks.',
      status: config.replayProtection ? 'PASS' : 'WARN',
      impact: 'Medium',
      recommendation: config.replayProtection
        ? 'Sequence checking is active on incoming ESP frames.'
        : 'Enable replay verification window to prevent duplicate state injection.'
    },
    {
      name: 'SA Key Lifetime Expiration Limit',
      desc: 'Audits key replacement frequency limits to restrict cryptanalytic exposure.',
      status: config.lifetime <= 86400 ? 'PASS' : 'WARN',
      impact: 'Low',
      recommendation: config.lifetime <= 86400
        ? 'Session key rotation timing is within compliant limits (<24h).'
        : 'Reduce Security Association lifetime to 28800s to limit attack window.'
    }
  ];

  // Calculate rating
  const passesCount = auditRules.filter(r => r.status === 'PASS').length;
  const ratingPercent = Math.round((passesCount / auditRules.length) * 100);

  const getScoreColor = (pct) => {
    if (pct >= 80) return 'text-successColor';
    if (pct >= 50) return 'text-warningColor';
    return 'text-dangerColor';
  };

  const getBadgeClass = (status) => {
    const base = "px-2 py-0.5 rounded font-bold text-[10px] border";
    return status === 'PASS' 
      ? `${base} bg-successColor/10 text-successColor border-successColor/30` 
      : `${base} bg-warningColor/10 text-warningColor border-warningColor/30`;
  };

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">Security Auditor</h1>
        <p className="text-textSecondary text-sm">Automated cryptographic compliance auditor based on IETF RFCs and NIST guidelines.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Compliance Rating Summary */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30 flex flex-col items-center justify-center text-center">
          <h3 className="flex items-center gap-2 font-semibold text-textPrimary mb-4 justify-center w-full">
            <span>Platform Compliance Score</span>
          </h3>

          <div className="my-6">
            <span className={`text-6xl font-extrabold ${getScoreColor(ratingPercent)}`}>
              {ratingPercent}%
            </span>
          </div>

          <div className="p-4 bg-bgTertiary rounded-lg border border-borderColor w-full box-border">
            <span className="text-xs text-textSecondary">Audited status:</span>
            <div className="flex justify-around mt-2 font-semibold text-sm">
              <span className="text-successColor">{passesCount} Passes</span>
              <span className="text-warningColor">{auditRules.length - passesCount} Warnings</span>
            </div>
          </div>

          <p className="text-[10px] text-textSecondary mt-4 px-2">
            Evaluations are updated automatically when changing parameters in the Testbed Configurator.
          </p>
        </div>

        {/* Detailed audit checks checklist */}
        <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30">
          <h3 className="flex items-center gap-2 font-semibold text-textPrimary mb-6">
            <span>Automated Check Results</span>
          </h3>

          <div className="flex flex-col gap-4">
            {auditRules.map((rule, idx) => (
              <div 
                key={idx} 
                className="border border-borderColor rounded-lg p-4 bg-bgTertiary"
              >
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <strong className="text-textPrimary text-sm md:text-base">{rule.name}</strong>
                  <span className={getBadgeClass(rule.status)}>
                    {rule.status === 'PASS' ? 'COMPLIANT' : 'VULNERABLE'}
                  </span>
                </div>
                
                <p className="text-xs text-textSecondary my-2 leading-relaxed">
                  {rule.desc}
                </p>

                <div className="border-t border-borderColor pt-2 mt-2 text-xs flex gap-2 items-center">
                  <Info size={14} className="text-accentColor shrink-0" />
                  <span className="text-textPrimary">{rule.recommendation}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
