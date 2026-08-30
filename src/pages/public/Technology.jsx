import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Brain, Network, BarChart2, ShieldAlert } from 'lucide-react';

export default function Technology() {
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

      <main className="flex-1 max-w-3xl mx-auto px-6 pt-32 pb-16">
        <h1 className="text-3xl font-extrabold text-textPrimary mb-2">Our Technology Stack</h1>
        <p className="text-sm text-textSecondary mb-8">CipherScope uses custom deep learning models and metadata classification layers.</p>

        <div className="flex flex-col gap-6">
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
            <h2 className="text-sm font-bold text-textPrimary mb-3 flex items-center gap-2">
              <Brain size={16} className="text-accentColor" />
              <span>ResNet-18 + Bi-LSTM Classifier</span>
            </h2>
            <p className="text-xs text-textSecondary leading-relaxed">
              We extract structural flow vectors (packet sizes, arrival times, headers) and model them as temporal data streams. The feature map is fed into a modified ResNet-18 convolutional network for spatial parameter detection, combined with a Bidirectional LSTM network to predict application signatures inside encrypted ESP flows.
            </p>
          </div>

          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
            <h2 className="text-sm font-bold text-textPrimary mb-3 flex items-center gap-2">
              <Network size={16} className="text-successColor" />
              <span>IKEv2 & ESP Parser Engine</span>
            </h2>
            <p className="text-xs text-textSecondary leading-relaxed">
              The platform implements low-level parsing for Internet Key Exchange (IKEv2) negotiations, logging Diffie-Hellman exchanges, certificate details, and NAT traversals. Captured ESP payloads are inspected at the header level to parse Security Parameter Index (SPI) values and sequence numbers.
            </p>
          </div>

          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
            <h2 className="text-sm font-bold text-textPrimary mb-3 flex items-center gap-2">
              <ShieldAlert size={16} className="text-warningColor" />
              <span>Cryptographic Compliance Audit</span>
            </h2>
            <p className="text-xs text-textSecondary leading-relaxed">
              CipherScope integrates security rules based on RFC 8221, NIST cryptocompliance requirements, and industry-standard CVE indices. It automatically flags weak keys, legacy Diffie-Hellman groups, vulnerable CBC configurations, and disabled PFS toggles.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-borderColor bg-bgSecondary py-6 text-center text-xs text-textSecondary">
        CipherScope &copy; 2026 | Built by <strong className="text-accentColor">new gen</strong>
      </footer>
    </div>
  );
}
