import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, BookOpen, Terminal, Code, Settings } from 'lucide-react';

export default function Documentation() {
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
          <Link to="/login" className="py-1.5 px-4 rounded-lg text-xs font-semibold bg-accentColor text-white hover:bg-violet-600 transition-all">Sign In</Link>
        </div>
      </nav>

      <main className="flex-1 max-w-3xl mx-auto px-6 pt-32 pb-16">
        <h1 className="text-3xl font-extrabold text-textPrimary mb-2">Platform Documentation</h1>
        <p className="text-sm text-textSecondary mb-8">Guides and configuration instructions for CipherScope audits.</p>

        <div className="flex flex-col gap-6">
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
            <h2 className="text-sm font-bold text-textPrimary mb-3 flex items-center gap-2">
              <Terminal size={16} className="text-accentColor" />
              <span>1. CLI Commands Guide</span>
            </h2>
            <p className="text-xs text-textSecondary leading-relaxed mb-3">
              CipherScope terminal shell accepts dynamic arguments. You can run automated audits straight from the Retro CLI console:
            </p>
            <pre className="bg-bgPrimary p-3 rounded-lg border border-borderColor text-[10px] font-mono text-emerald-400 overflow-x-auto">
              {`guest@nethunter:~$ config --mode t --enc gcm\n[+] Mode updated to: Tunnel\n[+] Encryption set to: AES-256-GCM\nguest@nethunter:~$ capture --start\n[*] Activating PCAP trace oninterface ipsec0...`}
            </pre>
          </div>

          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
            <h2 className="text-sm font-bold text-textPrimary mb-3 flex items-center gap-2">
              <Code size={16} className="text-successColor" />
              <span>2. Establishing VPN Testbeds</span>
            </h2>
            <p className="text-xs text-textSecondary leading-relaxed">
              To deploy an IPsec tunnel, define encapsulation parameters. Tunnel mode encapsulates both the original IP header and payload into a new outer IP packet, whereas Transport mode only encapsulates the payload layer. We recommend AES-256-GCM and Diffie-Hellman Group 19 (ECDH) for all modern configurations.
            </p>
          </div>

          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
            <h2 className="text-sm font-bold text-textPrimary mb-3 flex items-center gap-2">
              <Settings size={16} className="text-warningColor" />
              <span>3. Security Compliance Grades</span>
            </h2>
            <p className="text-xs text-textSecondary leading-relaxed">
              We audit configurations based on:
            </p>
            <ul className="text-xs text-textSecondary leading-relaxed list-disc list-inside mt-2 flex flex-col gap-1">
              <li>Encryption mode (AEAD / CBC verification)</li>
              <li>Perfect Forward Secrecy (PFS status checks)</li>
              <li>Anti-Replay Protection sequence window toggles</li>
              <li>Security Association (SA) lifetime expiration timings</li>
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
