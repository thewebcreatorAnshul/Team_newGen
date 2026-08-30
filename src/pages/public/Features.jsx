import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Radio, Cpu, CheckCircle } from 'lucide-react';

export default function Features() {
  const featureList = [
    { title: 'Dynamic Configurator Lab', desc: 'Allows testing combinations of IPsec configurations including Tunnel or Transport mode, Diffie-Hellman MODP/ECDH groups, AES-GCM ciphers, and key rotation timings.', icon: Lock },
    { title: 'AI Encryption Classifier', desc: 'Machine learning classifiers analyzing ESP parameters without payload decryption, predicting inside-tunnel application flows (VoIP, Messaging, Video stream).', icon: Cpu },
    { title: 'Wireshark-Compatible Tracer', desc: 'Live packet trace logging including IKE exchange protocols, sequence validations, and formatted hex payload inspector.', icon: Radio },
    { title: 'Cryptographic Security Auditor', desc: 'Automated policy validator auditing settings against RFC 8221 standards, security margins, and replay protections.', icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-bgPrimary flex flex-col">
      {/* Top Navbar */}
      <nav className="h-16 border-b border-borderColor bg-bgSecondary/60 backdrop-blur px-6 md:px-12 flex justify-between items-center fixed top-0 left-0 right-0 z-50">
        <Link to="/" className="flex items-center gap-2">
          <Shield size={20} className="text-accentColor" />
          <span className="font-extrabold text-base tracking-tight text-textPrimary">CipherScope</span>
        </Link>
        <div className="flex gap-3">
          <Link to="/" className="py-1.5 px-4 rounded-lg text-xs font-semibold hover:bg-bgTertiary text-textPrimary transition-all">Home</Link>
          <Link to="/dashboard/overview" className="py-1.5 px-4 rounded-lg text-xs font-semibold bg-accentColor text-white hover:bg-violet-600 transition-all">Dashboard</Link>
        </div>
      </nav>

      <main className="flex-1 max-w-4xl mx-auto px-6 pt-32 pb-16">
        <h1 className="text-3xl font-extrabold text-textPrimary mb-2">Core Platform Features</h1>
        <p className="text-sm text-textSecondary mb-8">Integrated utilities for VPN testbed generation, AI protocol detection, and vulnerability audits.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {featureList.map((item, idx) => (
            <div key={idx} className="bg-bgSecondary border border-borderColor rounded-xl p-6">
              <div className="w-8 h-8 rounded-lg bg-accentColor/10 flex items-center justify-center text-accentColor mb-4">
                <item.icon size={16} />
              </div>
              <h2 className="text-sm font-bold text-textPrimary mb-2">{item.title}</h2>
              <p className="text-xs text-textSecondary leading-relaxed mb-4">{item.desc}</p>
              <div className="flex items-center gap-1.5 text-xs text-successColor font-semibold">
                <CheckCircle size={14} />
                <span>Fully Implemented</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-borderColor bg-bgSecondary py-6 text-center text-xs text-textSecondary">
        CipherScope &copy; 2026 | Built by <strong className="text-accentColor">new gen</strong>
      </footer>
    </div>
  );
}
