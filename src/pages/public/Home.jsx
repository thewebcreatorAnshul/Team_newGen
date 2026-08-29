import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, Lock, Radio, Cpu, ArrowRight, CheckCircle, 
  Terminal, ShieldCheck, FileText, Settings, AlertTriangle, Play 
} from 'lucide-react';

export default function Home() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto transition steps in the animated cybersecurity visualization
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 6);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const trustBadges = [
    'IPsec', 'IKEv1', 'IKEv2', 'ESP', 'AES', 'HMAC', 'DH', 'PFS', 'IPv4', 'IPv6'
  ];

  const steps = [
    { label: 'Client Node', desc: 'Host initiates connection' },
    { label: 'IKE Negotiation', desc: 'Diffie-Hellman SA keying' },
    { label: 'IPsec Tunnel', desc: 'Encapsulated channel' },
    { label: 'Encrypted ESP', desc: 'Raw encrypted payload' },
    { label: 'AI Analysis', desc: 'Bi-LSTM feature extraction' },
    { label: 'Security Audit', desc: 'NIST SP 800-77 audit' }
  ];

  return (
    <div className="min-h-screen bg-bgPrimary text-textPrimary flex flex-col font-sans select-none">
      {/* 1. Navbar */}
      <nav className="h-16 border-b border-borderColor bg-bgSecondary/85 backdrop-blur px-6 lg:px-16 flex justify-between items-center fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center gap-2">
          <Shield size={20} className="text-accentColor" />
          <span className="font-extrabold text-base tracking-tight">CipherScope</span>
        </div>
        <div className="hidden lg:flex gap-8 text-xs font-semibold text-textSecondary">
          <a href="#product" className="hover:text-textPrimary transition-colors">Product</a>
          <a href="#solutions" className="hover:text-textPrimary transition-colors">Solutions</a>
          <a href="#technology" className="hover:text-textPrimary transition-colors">Technology</a>
          <Link to="/documentation" className="hover:text-textPrimary transition-colors">Documentation</Link>
          <a href="#security" className="hover:text-textPrimary transition-colors">Security</a>
          <a href="#pricing" className="hover:text-textPrimary transition-colors">Pricing</a>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="py-1.5 px-4 rounded-lg text-xs font-semibold border border-borderColor hover:bg-bgTertiary text-textPrimary transition-all">
            Sign In
          </Link>
          <Link 
            to="/dashboard/overview" 
            className="py-1.5 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all flex items-center gap-1.5 shadow-[0_0_12px_rgba(99,102,241,0.2)]"
          >
            <span>Get Started</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="pt-32 pb-16 px-6 max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accentColor/10 border border-accentColor/20 text-[10px] font-bold text-accentColor mb-5 uppercase tracking-wider">
            <Shield size={10} />
            <span>AI-POWERED VPN INTELLIGENCE</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4 text-textPrimary">
            See Through <br />
            <span className="bg-gradient-to-r from-accentColor via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Encrypted VPN Traffic.
            </span>
          </h1>

          <p className="text-sm md:text-base text-textSecondary leading-relaxed mb-8 max-w-lg">
            AI-powered IPsec protocol identification, traffic classification and automated security assessment for modern VPN infrastructures. Developed by team <strong className="text-accentColor font-bold">new gen</strong>.
          </p>

          <div className="flex flex-wrap gap-4 w-full sm:w-auto">
            <Link 
              to="/dashboard/overview" 
              className="flex-1 sm:flex-initial py-2.5 px-6 rounded-lg text-xs font-bold bg-accentColor text-white text-center hover:bg-violet-600 transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)]"
            >
              Launch Security Lab
            </Link>
            <a 
              href="#technology" 
              className="flex-1 sm:flex-initial py-2.5 px-6 rounded-lg text-xs font-bold border border-borderColor hover:bg-bgTertiary text-textSecondary hover:text-textPrimary text-center transition-all"
            >
              Explore Platform
            </a>
          </div>
        </div>

        {/* Sophisticated Flow Visualization */}
        <div className="flex-1 w-full bg-bgSecondary border border-borderColor rounded-2xl p-6 relative overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between border-b border-borderColor pb-3 mb-6 text-xs text-textSecondary font-mono">
            <span>PLATFORM DATAFLOW ANALYZER</span>
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-successColor glow-dot"></div>
              <span>SIMULATOR STATUS: ACTIVE</span>
            </span>
          </div>

          <div className="flex flex-col gap-4 relative">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div key={idx} className="relative">
                  <div className={`flex items-center gap-4 p-3 rounded-lg border transition-all duration-300 ${
                    isActive 
                      ? 'bg-accentColor/10 border-accentColor/45 translate-x-2' 
                      : 'bg-bgTertiary/40 border-borderColor/60'
                  }`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      isActive ? 'bg-accentColor text-white' : 'bg-bgSecondary text-textSecondary'
                    }`}>
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <span className={`text-xs font-bold block ${isActive ? 'text-textPrimary' : 'text-textSecondary'}`}>
                        {step.label}
                      </span>
                      <span className="text-[10px] text-textSecondary/70 block mt-0.5">{step.desc}</span>
                    </div>
                  </div>

                  {idx < steps.length - 1 && (
                    <div className="absolute left-[23px] top-[44px] w-0.5 h-4 bg-borderColor">
                      <div className={`w-full bg-accentColor transition-all duration-1000 ${
                        isActive ? 'h-full shadow-[0_0_8px_#6366f1]' : 'h-0'
                      }`} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Trust / Capability Strip */}
      <section className="bg-bgSecondary border-y border-borderColor py-8 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-6">
          <span className="text-[10px] uppercase font-bold text-textSecondary/60 tracking-wider">Protocol Audit Capability Matrix:</span>
          <div className="flex flex-wrap gap-3">
            {trustBadges.map((badge) => (
              <span 
                key={badge} 
                className="py-1 px-3 border border-borderColor rounded-md bg-bgTertiary text-xs font-mono font-bold text-textSecondary hover:text-textPrimary transition-colors"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Platform Overview Section */}
      <section id="product" className="py-20 px-6 max-w-6xl mx-auto w-full border-b border-borderColor">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-textPrimary mb-2">Platform Operational Modules</h2>
          <p className="text-xs md:text-sm text-textSecondary max-w-md mx-auto">Five unified core stages of secure VPN tunnel diagnostics and compliance checking.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { num: '01', title: 'Generation', desc: 'Spin up simulated IPsec tunnels matching specific encap modes and ciphers.' },
            { num: '02', title: 'Capture', desc: 'Monitor active packets and log PCAP captures detailing IKE key negotiations.' },
            { num: '03', title: 'Classification', desc: 'Feed captured tensors to deep neural networks to extract metadata profiles.' },
            { num: '04', title: 'Audit Assessment', desc: 'Audit tunnel strengths against compliance catalogs (NIST, RFC regulations).' },
            { num: '05', title: 'Export', desc: 'Create printable Technical and Executive vulnerability reports containing risk matrices.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-bgSecondary border border-borderColor rounded-xl p-5 hover:border-accentColor/20 transition-all flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-accentColor font-bold block mb-3">{item.num}</span>
                <h3 className="font-bold text-sm text-textPrimary mb-1.5">{item.title}</h3>
                <p className="text-xs text-textSecondary leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. AI Protocol Intelligence Section */}
      <section id="technology" className="py-20 px-6 max-w-6xl mx-auto w-full border-b border-borderColor grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="w-8 h-8 rounded-lg bg-accentColor/10 flex items-center justify-center text-accentColor mb-4">
            <Cpu size={16} />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-textPrimary mb-3">AI-Powered Flow Recognition</h2>
          <p className="text-xs md:text-sm text-textSecondary leading-relaxed mb-6">
            Even inside fully encrypted ESP tunnels, application payloads leave unique metadata traces. CipherScope uses convolutional ResNet layers combined with bidirectional LSTMs to recognize packet size histograms and inter-arrival timing maps, classifying inside-tunnel traffic without payload decryption.
          </p>
          <ul className="text-xs text-textSecondary flex flex-col gap-2.5">
            <li className="flex items-center gap-2">
              <CheckCircle size={14} className="text-successColor shrink-0" />
              <span>Real-time IKE version extraction (IKEv1/IKEv2)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle size={14} className="text-successColor shrink-0" />
              <span>Encapsulation mode detection (Tunnel vs. Transport)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle size={14} className="text-successColor shrink-0" />
              <span>Active cipher suite length mapping</span>
            </li>
          </ul>
        </div>

        {/* Example Analysis Card */}
        <div className="bg-bgSecondary border border-borderColor rounded-2xl p-6 shadow-2xl font-mono text-xs">
          <div className="flex justify-between items-center border-b border-borderColor pb-3 mb-4">
            <span className="text-textSecondary">FLOW CLASSIFIER OUTPUT</span>
            <span className="text-successColor font-bold">MATCH: 97.8%</span>
          </div>

          <div className="flex flex-col gap-3">
            {[
              { label: 'IPsec Protocol Detected', value: 'ESP (Protocol 50)' },
              { label: 'IKE Handshake Version', value: 'IKEv2 (RFC 7296)' },
              { label: 'Encapsulation Mode', value: 'Tunnel Mode' },
              { label: 'Encryption Cipher', value: 'AES-256-GCM (AEAD)' },
              { label: 'Key Agreement Exchange', value: 'DH Group 14 (2048-bit)' },
              { label: 'Perfect Forward Secrecy', value: 'PFS Enabled' }
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between border-b border-borderColor/30 pb-2">
                <span className="text-textSecondary/80">{item.label}</span>
                <span className="text-textPrimary font-semibold">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-1.5 font-sans">
            <div className="flex justify-between text-[10px] text-textSecondary font-bold">
              <span>MODEL CONFIDENCE INDEX</span>
              <span className="text-accentColor">97.8% Confidence</span>
            </div>
            <div className="h-2 bg-bgTertiary rounded-full overflow-hidden">
              <div className="h-full bg-accentColor w-[97.8%] rounded-full shadow-[0_0_8px_#6366f1]" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Security Assessment Section */}
      <section id="security" className="py-20 px-6 max-w-6xl mx-auto w-full border-b border-borderColor grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Large Security Score Visualization */}
        <div className="bg-bgSecondary border border-borderColor rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-2xl">
          <h3 className="font-bold text-xs text-textSecondary uppercase tracking-wider mb-6">COMPLIANCE SECURITY AUDIT</h3>
          
          <div className="relative w-44 h-44 flex items-center justify-center">
            <svg className="transform -rotate-90" width="160" height="160">
              <circle cx="80" cy="80" r="64" fill="transparent" stroke="#1f2937" strokeWidth="12" />
              <circle 
                cx="80" 
                cy="80" 
                r="64" 
                fill="transparent" 
                stroke="#10b981" 
                strokeWidth="12" 
                strokeDasharray="402.12" 
                strokeDashoffset="24.12" // 94% filled
                strokeLinecap="round"
                className="shadow-[0_0_12px_#10b981]"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-textPrimary leading-none">94%</span>
              <span className="text-[10px] text-successColor font-bold uppercase mt-1 tracking-wider">A- Grade</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 font-mono text-[10px] text-textSecondary w-full max-w-xs">
            <div className="flex justify-between border-b border-borderColor/40 pb-1.5">
              <span>PFS Check</span>
              <span className="text-successColor font-bold">PASS (ECDH-19)</span>
            </div>
            <div className="flex justify-between border-b border-borderColor/40 pb-1.5">
              <span>Replay Window</span>
              <span className="text-successColor font-bold">PASS (Active)</span>
            </div>
            <div className="flex justify-between">
              <span>Key Lifetime</span>
              <span className="text-successColor font-bold">PASS (28800s)</span>
            </div>
          </div>
        </div>

        <div>
          <div className="w-8 h-8 rounded-lg bg-successColor/10 flex items-center justify-center text-successColor mb-4">
            <ShieldCheck size={16} />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-textPrimary mb-3">Vulnerability Scoring & Audits</h2>
          <p className="text-xs md:text-sm text-textSecondary leading-relaxed mb-6">
            Assess configuration strengths instantly. We parse your tunnel structures and check them against standard vulnerabilities (such as IKE eavesdropping, CBC oracle padding vulnerabilities, legacy MODP groups, and outdated session key lifetimes), issuing compliance grades (A through F).
          </p>
          <ul className="text-xs text-textSecondary flex flex-col gap-2.5 font-sans">
            <li className="flex items-center gap-2">
              <CheckCircle size={14} className="text-successColor shrink-0" />
              <span>NIST SP 800-77 Rev. 1 compliant testing</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle size={14} className="text-successColor shrink-0" />
              <span>IETF RFC 8221 cryptographic validations</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle size={14} className="text-successColor shrink-0" />
              <span>Automatic threat matrix vector updates</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 7. Traffic Intelligence Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full border-b border-borderColor grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="w-8 h-8 rounded-lg bg-accentColor/10 flex items-center justify-center text-accentColor mb-4">
            <Radio size={16} />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-textPrimary mb-3">Traffic Signature Classification</h2>
          <p className="text-xs md:text-sm text-textSecondary leading-relaxed mb-6">
            Recognize application profiles routing inside the encrypted envelope. Our neural networks map raw byte vectors to classification lists, separating messaging patterns, audio voice call streams, video frame updates, SMTP emails, and administrative ICMP flows.
          </p>
        </div>

        {/* Traffic percentages bar list */}
        <div className="bg-bgSecondary border border-borderColor rounded-2xl p-6 shadow-2xl flex flex-col gap-4">
          <h3 className="font-bold text-xs text-textSecondary uppercase tracking-wider mb-2">TUNNEL TRAFFIC BREAKDOWN</h3>
          {[
            { label: 'VoIP (RTP voice calling)', pct: 45, color: 'bg-emerald-500 shadow-[0_0_8px_#10b981]' },
            { label: 'Video Streaming (Netflix/YouTube)', pct: 28, color: 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' },
            { label: 'Web-browsing (HTTPS Data exchange)', pct: 15, color: 'bg-cyan-500 shadow-[0_0_8px_#06b6d4]' },
            { label: 'Messaging (WhatsApp/Signal)', pct: 8, color: 'bg-purple-500 shadow-[0_0_8px_#a855f7]' },
            { label: 'SMTP E-mail / ICMP pings / Unknown', pct: 4, color: 'bg-gray-500' }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col gap-1.5 text-xs">
              <div className="flex justify-between text-textSecondary">
                <span className="font-sans font-semibold">{item.label}</span>
                <span className="font-mono font-bold text-textPrimary">{item.pct}%</span>
              </div>
              <div className="h-2 bg-bgTertiary rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. VPN Testbed Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full border-b border-borderColor grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* VPN Testbed preview config */}
        <div className="bg-bgSecondary border border-borderColor rounded-2xl p-6 shadow-2xl flex flex-col gap-4">
          <div className="flex items-center gap-2 font-bold text-xs text-textSecondary uppercase border-b border-borderColor pb-3 mb-2">
            <Settings size={15} className="text-accentColor" />
            <span>Configurable Lab Parameters</span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs font-mono">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-textSecondary uppercase font-bold">Encapsulation</span>
              <div className="py-2 px-3 rounded bg-bgTertiary border border-borderColor text-textPrimary">Tunnel mode</div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-textSecondary uppercase font-bold">Address Mode</span>
              <div className="py-2 px-3 rounded bg-bgTertiary border border-borderColor text-textPrimary">IPv4 Address</div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-textSecondary uppercase font-bold">Cipher suite</span>
              <div className="py-2 px-3 rounded bg-bgTertiary border border-borderColor text-textPrimary">AES-256-GCM</div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-textSecondary uppercase font-bold">DH Exchange</span>
              <div className="py-2 px-3 rounded bg-bgTertiary border border-borderColor text-textPrimary">Group 19 (ECDH)</div>
            </div>
          </div>
          <div className="flex items-center gap-2 py-1 px-2.5 rounded-lg bg-bgTertiary border border-borderColor w-fit text-[10px] text-textSecondary font-bold mt-2">
            <CheckCircle size={12} className="text-successColor" />
            <span>PFS Exchange & Anti-Replay checking: Active</span>
          </div>
        </div>

        <div>
          <div className="w-8 h-8 rounded-lg bg-accentColor/10 flex items-center justify-center text-accentColor mb-4">
            <Settings size={16} />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-textPrimary mb-3">Configurable Lab Environments</h2>
          <p className="text-xs md:text-sm text-textSecondary leading-relaxed">
            Modify tunnel details and test how they impact security assessments. Our testing console supports selecting combinations of encapsulation protocols, addressing schemes, DH group margins, key rotation time limits, and anti-replay window protection settings.
          </p>
        </div>
      </section>

      {/* 9. Threat Matrix Preview */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full border-b border-borderColor">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-textPrimary mb-2">Vulnerability Threat Matrix</h2>
          <p className="text-xs md:text-sm text-textSecondary max-w-md mx-auto">Simulated matrix detailing security vulnerabilities, severity levels, and remediation steps.</p>
        </div>

        <div className="bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-2xl">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-bgTertiary text-textSecondary font-semibold border-b border-borderColor">
                <th className="py-3 px-4">Identified Threat Vector</th>
                <th className="py-3 px-4">Severity</th>
                <th className="py-3 px-4">Risk Mappings</th>
                <th className="py-3 px-4">Remediation Action</th>
              </tr>
            </thead>
            <tbody className="text-textPrimary font-mono">
              <tr className="border-b border-borderColor">
                <td className="py-3 px-4 font-semibold font-sans">IKE Negotiation Interception</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-red-500/10 border border-red-500/30 text-red-400 font-bold">Critical</span>
                </td>
                <td className="py-3 px-4 font-sans text-textSecondary">Weak DH group key exchange</td>
                <td className="py-3 px-4 font-sans text-textSecondary">Force DH group 19+ ECDH exchanges.</td>
              </tr>
              <tr className="border-b border-borderColor">
                <td className="py-3 px-4 font-semibold font-sans">Padding Oracle Attack Vulnerability</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold">High</span>
                </td>
                <td className="py-3 px-4 font-sans text-textSecondary">CBC mode encryption padding</td>
                <td className="py-3 px-4 font-sans text-textSecondary">Upgrade legacy CBC configurations to GCM (AEAD).</td>
              </tr>
              <tr className="border-b border-borderColor">
                <td className="py-3 px-4 font-semibold font-sans">Session Key Leakage Propagation</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-red-500/10 border border-red-500/30 text-red-400 font-bold">Critical</span>
                </td>
                <td className="py-3 px-4 font-sans text-textSecondary">Disabled Perfect Forward Secrecy</td>
                <td className="py-3 px-4 font-sans text-textSecondary">Activate PFS on IPsec Phase 2 specifications.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 10. Executive Report Preview */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full border-b border-borderColor grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="w-8 h-8 rounded-lg bg-accentColor/10 flex items-center justify-center text-accentColor mb-4">
            <FileText size={16} />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-textPrimary mb-3">Executive Compliance Reports</h2>
          <p className="text-xs md:text-sm text-textSecondary leading-relaxed">
            Generate and export printable reports. Each printout includes a high-level executive summary, technical tunnel specification sheets, detailed security audit checklists, and remediation instructions.
          </p>
        </div>

        {/* Executive Memo Card */}
        <div className="bg-bgSecondary border border-borderColor rounded-2xl p-6 shadow-2xl font-sans text-xs flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-borderColor pb-3 mb-2 font-mono">
            <span className="text-textSecondary">MEMO: SECURITY POSTURE</span>
            <span className="text-accentColor font-bold">RISK: LOW (18/100)</span>
          </div>

          <p className="text-xs text-textSecondary leading-relaxed">
            This document certifies that the evaluated IPsec VPN tunnel (Tunnel Mode, AES-256-GCM, DH-Group 19, PFS Enabled) has passed our compliance verification check. There are no active high-severity vulnerabilities. Session key rotation cycles are within secure baseline intervals (<strong className="text-textPrimary font-semibold">28800s</strong>).
          </p>
          
          <div className="flex justify-between items-center text-[10px] text-textSecondary border-t border-borderColor pt-4 mt-2 font-mono">
            <span>AUDITOR: CIPHERSCOPE AGENT</span>
            <span>VERIFIED: RFC 8221</span>
          </div>
        </div>
      </section>

      {/* 11. Technical Architecture Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full border-b border-borderColor">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-textPrimary mb-2">Technical Analysis Pipeline</h2>
          <p className="text-xs md:text-sm text-textSecondary max-w-md mx-auto">How CipherScope processes raw bytes and extracts flow insights.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans text-xs">
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-5">
            <div className="w-6.5 h-6.5 rounded-lg bg-accentColor/10 flex items-center justify-center text-accentColor mb-4">
              <Terminal size={14} />
            </div>
            <h3 className="font-bold text-textPrimary mb-2">1. Packet Feature Capture</h3>
            <p className="text-textSecondary leading-relaxed">
              Monitors Raw interface sockets, filtering for ESP protocols, sequence numbers, and packet timestamps to build structural flow profiles.
            </p>
          </div>

          <div className="bg-bgSecondary border border-borderColor rounded-xl p-5">
            <div className="w-6.5 h-6.5 rounded-lg bg-accentColor/10 flex items-center justify-center text-accentColor mb-4">
              <Cpu size={14} />
            </div>
            <h3 className="font-bold text-textPrimary mb-2">2. Deep Learning Classification</h3>
            <p className="text-textSecondary leading-relaxed">
              Feeds spatial and temporal trace metrics to Convolutional ResNet networks and bidirectional LSTM layers to identify payload categories.
            </p>
          </div>

          <div className="bg-bgSecondary border border-borderColor rounded-xl p-5">
            <div className="w-6.5 h-6.5 rounded-lg bg-accentColor/10 flex items-center justify-center text-accentColor mb-4">
              <Shield size={14} />
            </div>
            <h3 className="font-bold text-textPrimary mb-2">3. Policy Compliance Auditing</h3>
            <p className="text-textSecondary leading-relaxed">
              Cross-references classifications against NIST frameworks, flagging insecure key agreements or legacy CBC ciphers.
            </p>
          </div>
        </div>
      </section>

      {/* 12. CTA Section */}
      <section className="py-24 px-6 text-center max-w-4xl mx-auto w-full">
        <h2 className="text-3xl md:text-4xl font-extrabold text-textPrimary mb-4">Audit Your VPN Gateways Today</h2>
        <p className="text-xs md:text-sm text-textSecondary max-w-md mx-auto mb-8 leading-relaxed">
          Configure testbeds, execute AI packet classification scans, and verify cryptographic security compliance in one unified console.
        </p>
        <Link 
          to="/dashboard/overview" 
          className="py-3 px-8 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] inline-block"
        >
          Launch CipherScope Console
        </Link>
      </section>

      {/* 13. Footer */}
      <footer className="border-t border-borderColor bg-bgSecondary py-8 px-6 lg:px-16 text-xs text-textSecondary mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-accentColor" />
            <span className="font-extrabold text-textPrimary">CipherScope</span>
          </div>
          <span>Platform &copy; 2026 | Built by <strong className="text-accentColor uppercase">new gen</strong> systems team</span>
        </div>
      </footer>
    </div>
  );
}
