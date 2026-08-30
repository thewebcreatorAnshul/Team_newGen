import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, Target, Calendar } from 'lucide-react';

export default function About() {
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

      {/* Main Content */}
      <main className="flex-1 max-w-3xl mx-auto px-6 pt-32 pb-16">
        <h1 className="text-3xl font-extrabold text-textPrimary mb-2">About CipherScope</h1>
        <p className="text-sm text-textSecondary mb-8">Developed by team <strong className="text-accentColor">new gen</strong>.</p>

        <div className="flex flex-col gap-8">
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
            <h2 className="text-sm font-bold text-textPrimary mb-3 flex items-center gap-2">
              <Target size={16} className="text-accentColor" />
              <span>Project Mission</span>
            </h2>
            <p className="text-xs text-textSecondary leading-relaxed">
              Our mission is to democratize security compliance audits for IPsec configurations. VPN configurations are notoriously complex to audit manually, often leaving gateways vulnerable to cryptographic leaks, downgrade attacks, or misconfigured keying lifetimes. CipherScope automates this process through modular simulation and advanced deep learning analysis.
            </p>
          </div>

          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
            <h2 className="text-sm font-bold text-textPrimary mb-3 flex items-center gap-2">
              <Users size={16} className="text-successColor" />
              <span>Team new gen</span>
            </h2>
            <p className="text-xs text-textSecondary leading-relaxed">
              We are a team of systems developers, data scientists, and security researchers dedicated to creating next-generation platform instrumentation. By combining deep learning techniques (like flow size-distribution profiling) with protocol auditing specifications (like IETF RFCs), we bridges the gap between machine learning and network engineering.
            </p>
          </div>

          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
            <h2 className="text-sm font-bold text-textPrimary mb-3 flex items-center gap-2">
              <Calendar size={16} className="text-warningColor" />
              <span>Technical Roadmap</span>
            </h2>
            <ul className="text-xs text-textSecondary leading-relaxed list-disc list-inside flex flex-col gap-2">
              <li>IKEv2 / ESP / AH simulation testbeds (Completed)</li>
              <li>CNN & Bi-LSTM flow categorization engine (Completed)</li>
              <li>Interactive dashboard & packet inspectors (Completed)</li>
              <li>Real-world firewall/routing orchestration integrations (Planned Q4)</li>
            </ul>
          </div>
        </div>
      </main>

      <footer className="border-t border-borderColor bg-bgSecondary py-6 text-center text-xs text-textSecondary">
        CipherScope &copy; 2026 | Built by <strong className="text-accentColor">new gen</strong>
      </footer>
    </div>
  );
}
