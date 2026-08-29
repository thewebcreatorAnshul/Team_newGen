import React, { useState, useEffect } from 'react';
import { Cpu, ShieldCheck, BarChart2, Radio, Info, Activity, Database, Server } from 'lucide-react';

export default function AIEngine({ config, stats, onTriggerScan }) {
  const [selectedCapture, setSelectedCapture] = useState('cap-9f8');
  const [pipelineStep, setPipelineStep] = useState(-1);
  const [isScanning, setIsScanning] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const pipeline = [
    'PCAP Ingestion', 'Packet Parsing', 'Protocol Detection', 'IKE Detection',
    'ESP/AH ID', 'Crypto Fingerprinting', 'Traffic Classification', 'Security Audit', 'Report Generation'
  ];

  const handleInference = () => {
    setIsScanning(true);
    setShowResults(false);
    setPipelineStep(0);
  };

  // Simulate pipeline progress animation
  useEffect(() => {
    if (!isScanning) return;
    
    if (pipelineStep < pipeline.length) {
      const timer = setTimeout(() => {
        setPipelineStep(prev => prev + 1);
      }, 350);
      return () => clearTimeout(timer);
    } else {
      setIsScanning(false);
      setShowResults(true);
      onTriggerScan();
    }
  }, [isScanning, pipelineStep]);

  const predictions = [
    { label: 'IPsec Protocol', val: 'ESP (Encapsulating Security Payload)', conf: 99.8 },
    { label: 'IKE Version', val: 'IKEv2 (RFC 7296)', conf: 99.4 },
    { label: 'Mode', val: 'Tunnel Mode (Full IP Encap)', conf: 98.6 },
    { label: 'Encryption', val: 'AES-256-GCM', conf: 99.2 },
    { label: 'Authentication', val: 'AEAD (Integrity Embedded)', conf: 99.0 },
    { label: 'Key Exchange', val: 'ECDH / DH Group 19', conf: 96.8 },
    { label: 'PFS', val: 'Enabled (Elliptic Curve)', conf: 97.5 },
    { label: 'Replay Protection', val: 'Enabled (64-frame Window)', conf: 98.0 },
    { label: 'SA Lifetime', val: '8 Hours (28800s)', conf: 95.0 }
  ];

  const trafficPredictions = [
    { label: 'Web Browsing', pct: 42, color: 'bg-indigo-500' },
    { label: 'Video Streaming', pct: 24, color: 'bg-purple-500' },
    { label: 'VoIP RTP Voice', pct: 15, color: 'bg-emerald-500' },
    { label: 'WhatsApp messaging', pct: 9, color: 'bg-cyan-500' },
    { label: 'SMTP Secure Mail', pct: 6, color: 'bg-amber-500' },
    { label: 'Other Protocols', pct: 4, color: 'bg-gray-500' }
  ];

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
      
      {/* Simulation/Demo Notice Alert Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">AI METADATA INFERENCE MODE</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            The neural classifiers operate using side-channel traffic signatures. Visual predictions represent simulated classifications on sandbox packet buffers. Actual cryptographic decryption of payloads is not executed.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">AI Protocol Identification</h1>
          <p className="text-textSecondary text-sm">Deep learning side-channel auditor for encrypted network traces.</p>
        </div>

        {/* Input Selector and trigger button */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 py-1.5 px-3 border border-borderColor rounded-lg bg-bgSecondary text-xs">
            <Database size={13} className="text-accentColor shrink-0" />
            <select 
              value={selectedCapture}
              onChange={(e) => setSelectedCapture(e.target.value)}
              className="bg-transparent border-none outline-none text-textPrimary text-xs cursor-pointer focus:ring-0"
            >
              <option value="cap-9f8">IPsec_Audit_Trace_1.pcap</option>
              <option value="cap-4a7">Legacy_Branch_Handshake.pcap</option>
            </select>
          </div>

          <button 
            onClick={handleInference}
            disabled={isScanning}
            className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none disabled:opacity-50"
          >
            <Cpu size={14} className={isScanning ? 'animate-spin' : ''} />
            <span>{isScanning ? 'Processing Pipeline...' : 'Run Identification'}</span>
          </button>
        </div>
      </div>

      {/* Analysis Pipeline Progress Visualization */}
      <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 shadow-xl">
        <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider block mb-4">Neural Pipeline Execution Stages</span>
        <div className="grid grid-cols-2 md:grid-cols-9 gap-3">
          {pipeline.map((step, idx) => {
            const isPassed = pipelineStep > idx;
            const isCurrent = pipelineStep === idx;
            return (
              <div 
                key={idx} 
                className={`p-3 border rounded-lg flex flex-col gap-1.5 transition-all text-center ${
                  isCurrent ? 'bg-accentColor/10 border-accentColor/50 scale-105' :
                  isPassed ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-bgTertiary/30 border-borderColor/60'
                }`}
              >
                <span className={`text-[10px] font-bold block ${
                  isCurrent ? 'text-accentColor' : 
                  isPassed ? 'text-successColor' : 'text-textSecondary'
                }`}>
                  {step}
                </span>
                <span className="text-[9px] text-textSecondary/50 font-semibold block">Stage {idx + 1}</span>
              </div>
            );
          })}
        </div>
      </div>

      {showResults && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          {/* Predicted Parameters Columns */}
          <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col gap-5 shadow-2xl">
            <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider border-b border-borderColor pb-3 mb-2 flex items-center gap-2">
              <ShieldCheck size={16} className="text-successColor" />
              <span>IPsec Classifier Predictions</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {predictions.map((p, idx) => (
                <div key={idx} className="p-3 bg-bgTertiary/50 border border-borderColor rounded-lg flex flex-col gap-1.5">
                  <div className="flex justify-between text-[10px] text-textSecondary">
                    <span className="font-sans font-bold uppercase">{p.label}</span>
                    <span className="font-mono font-bold text-successColor">{p.conf}% Confidence</span>
                  </div>
                  <strong className="text-xs font-bold text-textPrimary">{p.val}</strong>
                  <div className="h-1 bg-bgPrimary rounded-full overflow-hidden">
                    <div className="h-full bg-accentColor rounded-full" style={{ width: `${p.conf}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right sidebar: Traffic prediction and explainability */}
          <div className="flex flex-col gap-6">
            {/* Traffic predictions */}
            <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-4">
              <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider border-b border-borderColor pb-3">Side-Channel Traffic Predictions</h3>
              <div className="flex flex-col gap-3 font-mono text-[10px] text-textSecondary">
                {trafficPredictions.map((t, idx) => (
                  <div key={idx} className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span>{t.label}</span>
                      <strong className="text-textPrimary">{t.pct}%</strong>
                    </div>
                    <div className="h-1.5 bg-bgTertiary rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${t.color}`} style={{ width: `${t.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Explainability Panel */}
            <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-4">
              <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider border-b border-borderColor pb-3 flex items-center gap-1.5">
                <Info size={14} className="text-accentColor" />
                <span>Explainability Panel</span>
              </h3>
              <div className="flex flex-col gap-3.5 text-xs text-textSecondary leading-normal">
                <div>
                  <strong className="text-textPrimary block mb-1">Packet Size Distributions (Payload histograms)</strong>
                  <p className="text-[11px] leading-relaxed">
                    Model detected a heavy clustering of payload lengths around 240 bytes. This signature aligns with VoIP voice frame encapsulation profiles.
                  </p>
                </div>
                <div>
                  <strong className="text-textPrimary block mb-1">Inter-Arrival Time (IAT) Statistics</strong>
                  <p className="text-[11px] leading-relaxed">
                    Trace exhibits highly periodic frame transmission delays (~20ms jitter margins), characteristic of active real-time calling loops.
                  </p>
                </div>
                <div className="p-3 bg-bgTertiary/50 border border-borderColor rounded-lg text-[10px]">
                  <strong className="text-textPrimary block mb-0.5">Audit Signatures Disclaimer:</strong>
                  All prediction metrics are calculated using metadata attributes. Target user payload data remains encrypted inside ESP structures.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Model Spec cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Model Version', val: import.meta.env.VITE_AI_MODEL_ARCH || 'ResNet-18 + Bi-LSTM v2.1' },
          { label: 'Training Dataset', val: import.meta.env.VITE_AI_DATASET_SIZE || '1,250,000 Flows' },
          { label: 'Inference speed', val: import.meta.env.VITE_AI_MODEL_INFERENCE_TIME || '< 8.4 ms' },
          { label: 'Analyzed Packets', val: '34 Frames' },
          { label: 'Extracted Features', val: '128 Tensors' }
        ].map((item, idx) => (
          <div key={idx} className="bg-bgSecondary border border-borderColor rounded-xl p-4 font-mono text-[10px] text-textSecondary">
            <span className="text-textSecondary/50 font-sans font-bold uppercase block mb-1.5">{item.label}</span>
            <strong className="text-textPrimary font-semibold">{item.val}</strong>
          </div>
        ))}
      </div>

    </div>
  );
}

// Simple Icon helper wrapper for AlertTriangle
function AlertTriangle(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}
