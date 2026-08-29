import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, Server, Network, Terminal, Cpu, ShieldAlert, 
  Grid3X3, FileText, ChevronRight, ArrowLeft 
} from 'lucide-react';

export default function Architecture() {
  const [selectedNode, setSelectedNode] = useState('testbed');

  const nodes = {
    testbed: {
      title: 'VPN Testbed Generator',
      purpose: 'Simulates local VPN setups with configurable ciphers and anti-replay properties in a sandboxed laboratory environment.',
      inputs: 'Operator Wizard preferences (IP stack configurations, key lifetimes, encryption modes, traffic profile profiles).',
      outputs: 'StrongSwan `ipsec.conf` file configurations previews and live interface variables.',
      technology: 'StrongSwan IPSec daemon, Linux socket tunnels configuration interfaces.',
      status: 'Active (Simulated Node)',
      icon: Server,
      color: 'text-accentColor',
      borderColor: 'border-accentColor/40 bg-accentColor/10'
    },
    capture: {
      title: 'Packet Capture Interface',
      purpose: 'Binds to network socket listeners, logging incoming frame headers and intervals.',
      inputs: 'Raw Ethernet socket interface data packet streams.',
      outputs: 'Vantage point trace PCAP/PCAP-NG binaries buffers.',
      technology: 'TCPDump bindings, Libpcap socket hooks interface.',
      status: 'Active (Simulated Ingestion)',
      icon: Network,
      color: 'text-sky-400',
      borderColor: 'border-sky-400/40 bg-sky-400/10'
    },
    parser: {
      title: 'Packet Parser Module',
      purpose: 'Decodes frame payloads and extracts direction, length, sequence numbers, and temporal delay characteristics.',
      inputs: 'PCAP trace buffer binary packets files.',
      outputs: 'Jitter timing intervals vectors, frame size histograms, headers SPI data.',
      technology: 'Pyshark metadata filters, Scapy layer decoders.',
      status: 'Active (Simulated Parser)',
      icon: Terminal,
      color: 'text-emerald-400',
      borderColor: 'border-emerald-400/40 bg-emerald-400/10'
    },
    ai: {
      title: 'AI Intelligence Classifier',
      purpose: 'Uses convolutional layers (ResNet-18) and sequence models (Bidirectional LSTM) to identify traffic categories without decryption.',
      inputs: 'Jitter timing vectors, inter-arrival frame size distributions.',
      outputs: 'Side-channel app predictions percentages (VoIP, Video, Web) and inference confidence scores.',
      technology: 'PyTorch neural frameworks, Scikit-learn normalizers.',
      status: 'Active (Simulated Classifier)',
      icon: Cpu,
      color: 'text-purple-400',
      borderColor: 'border-purple-400/40 bg-purple-400/10'
    },
    security: {
      title: 'Security Compliance Engine',
      purpose: 'Audits configuration records against cybersecurity standard catalogs (NIST SP 800-77, RFC 8221).',
      inputs: 'IKE negotiation parameters, DH groups, cipher strengths, sequence window configurations.',
      outputs: 'Compliance health grades (A to F), numeric safety ratings (e.g. 87/100).',
      technology: 'NIST cryptography policies matrix validator.',
      status: 'Active (Simulated Engine)',
      icon: ShieldAlert,
      color: 'text-warningColor',
      borderColor: 'border-warningColor/40 bg-warningColor/10'
    },
    threat: {
      title: 'Threat Matrix Analyzer',
      purpose: 'Cross-checks findings against threat logs to display mitigation solutions.',
      inputs: 'Compliance faults, metadata leaks, outdated DH group classifications.',
      outputs: '3x3 Likelihood vs Impact risk rating grids, CVSS parameters threat detail panels.',
      technology: 'MITRE ATT&CK mapping database profiles.',
      status: 'Active (Simulated Threat Matrix)',
      icon: Grid3X3,
      color: 'text-rose-400',
      borderColor: 'border-rose-400/40 bg-rose-400/10'
    },
    reports: {
      title: 'Executive Report Compiler',
      purpose: 'Aggregates testbed data, AI classifier scores, and compliance metrics into printable audit documents.',
      inputs: 'Project metadata records, parsed threat matrices, classifier statistics.',
      outputs: 'Printable executive and technical compliance report files.',
      technology: 'HTML5 Print styles, CSS Page Break selectors.',
      status: 'Active (Simulated Report Generator)',
      icon: FileText,
      color: 'text-indigo-400',
      borderColor: 'border-indigo-400/40 bg-indigo-400/10'
    }
  };

  const selected = nodes[selectedNode];

  return (
    <div className="min-h-screen bg-bgPrimary text-textPrimary flex flex-col font-sans select-none">
      {/* Top Navbar */}
      <nav className="h-16 border-b border-borderColor bg-bgSecondary/85 backdrop-blur px-6 md:px-12 flex justify-between items-center fixed top-0 left-0 right-0 z-50">
        <Link to="/" className="flex items-center gap-2">
          <Shield size={20} className="text-accentColor" />
          <span className="font-extrabold text-base tracking-tight text-textPrimary">CipherScope Architecture</span>
        </Link>
        <div className="flex gap-3">
          <Link to="/" className="py-1.5 px-4 rounded-lg text-xs font-semibold hover:bg-bgTertiary text-textPrimary transition-all">Home</Link>
          <Link to="/documentation" className="py-1.5 px-4 rounded-lg text-xs font-semibold hover:bg-bgTertiary text-textPrimary transition-all">Documentation</Link>
        </div>
      </nav>

      {/* Hero Header */}
      <div className="pt-28 pb-6 px-6 max-w-5xl mx-auto w-full text-center">
        <Link to="/technology" className="inline-flex items-center gap-1 text-xs text-accentColor hover:underline mb-3">
          <ArrowLeft size={12} />
          <span>Back to Technology</span>
        </Link>
        <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary mb-2">Platform System Architecture</h1>
        <p className="text-sm text-textSecondary max-w-lg mx-auto">
          An overview of the CipherScope network inspection pipeline. Click on any pipeline node to inspect technical parameters.
        </p>
      </div>

      {/* Main Grid View */}
      <div className="max-w-5xl mx-auto w-full px-6 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Interactive SVG Flow diagram */}
        <div className="lg:col-span-7 bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-4">
          <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider mb-2 block">System Execution Flow</span>
          
          <div className="flex flex-col gap-2 font-mono">
            {Object.keys(nodes).map(key => {
              const node = nodes[key];
              const isSelected = selectedNode === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedNode(key)}
                  className={`w-full flex items-center justify-between p-3.5 border rounded-xl text-left cursor-pointer transition-all ${
                    isSelected ? node.borderColor : 'bg-transparent border-borderColor hover:bg-bgTertiary/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <node.icon size={16} className={node.color} />
                    <span className="text-xs font-bold text-textPrimary">{node.title}</span>
                  </div>
                  <ChevronRight size={14} className="text-textSecondary/50" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Node Details metadata panel */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-2xl relative overflow-hidden">
            {/* Visual accent indicator bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-accentColor" />

            <div className="flex items-center gap-2.5 mb-4">
              <selected.icon size={18} className={selected.color} />
              <h3 className="font-bold text-sm text-textPrimary tracking-tight">{selected.title}</h3>
            </div>

            <div className="flex flex-col gap-4 text-xs">
              <div>
                <span className="text-[10px] text-textSecondary uppercase font-bold block mb-1">Purpose</span>
                <p className="text-textSecondary leading-relaxed">{selected.purpose}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-borderColor pt-3">
                <div>
                  <span className="text-[10px] text-textSecondary uppercase font-bold block mb-1">Inputs</span>
                  <p className="text-[11px] text-textSecondary leading-normal">{selected.inputs}</p>
                </div>
                <div>
                  <span className="text-[10px] text-textSecondary uppercase font-bold block mb-1">Outputs</span>
                  <p className="text-[11px] text-textSecondary leading-normal">{selected.outputs}</p>
                </div>
              </div>

              <div className="border-t border-borderColor pt-3 grid grid-cols-2 gap-4 font-mono text-[10px]">
                <div>
                  <span className="text-[10px] text-textSecondary uppercase font-sans font-bold block mb-1">Framework Stack</span>
                  <p className="text-textSecondary">{selected.technology}</p>
                </div>
                <div>
                  <span className="text-[10px] text-textSecondary uppercase font-sans font-bold block mb-1">Audit status</span>
                  <span className="px-1.5 py-0.2 rounded bg-successColor/10 text-successColor border border-successColor/20 font-bold uppercase inline-block">
                    {selected.status.split(' ')[0]}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sandbox disclaimer */}
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-4 text-[11px] text-textSecondary leading-relaxed">
            <strong className="text-textPrimary block mb-1 font-bold">Simulator Constraint:</strong>
            All pipelines execute mock audits on simulated captures inside memory containers. Physical gateway interfaces remain isolated.
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="border-t border-borderColor bg-bgSecondary py-6 text-center text-xs text-textSecondary mt-auto">
        CipherScope &copy; 2026 | Built by <strong className="text-accentColor uppercase">new gen</strong> systems team
      </footer>
    </div>
  );
}
