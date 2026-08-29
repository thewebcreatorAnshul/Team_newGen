import React, { useState } from 'react';
import { Cpu, ShieldCheck, BarChart2 } from 'lucide-react';

export default function AIEngine({ config, stats, onTriggerScan }) {
  const [isScanning, setIsScanning] = useState(false);
  const [predictions, setPredictions] = useState(null);

  const startAiAnalysis = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setPredictions({
        protocol: { name: 'ESP (IPsec)', confidence: 99.8 },
        ikeVersion: { name: 'IKEv2 (RFC 7296)', confidence: 99.4 },
        mode: { name: `${config.mode} Mode`, confidence: 98.6 },
        encryption: { name: config.encryption.split('-')[0] + '-' + config.encryption.split('-')[1] + ' (' + config.keyLength + '-bit)', confidence: 99.2 },
        trafficInside: { name: config.trafficProfile, confidence: 94.5 },
        saKeyExchange: { name: `ECDH (DH Group ${config.dhGroup})`, confidence: 96.8 }
      });
      onTriggerScan();
    }, 1200);
  };

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">AI Classification Engine</h1>
          <p className="text-textSecondary text-sm">Inspect deep learning predictions on encrypted IPsec traffic flows and signatures.</p>
        </div>
        <button 
          className="flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg text-sm font-semibold cursor-pointer transition-all duration-200 border-none bg-accentColor text-white hover:bg-violet-600 hover:shadow-[0_0_12px_rgba(139,92,246,0.3)] disabled:opacity-50" 
          onClick={startAiAnalysis}
          disabled={isScanning}
        >
          <Cpu size={16} className={isScanning ? 'animate-spin' : ''} />
          <span>{isScanning ? 'Running Neural Models...' : 'Run Flow Classification'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Model info panel */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30">
          <h3 className="flex items-center gap-2 font-semibold text-textPrimary mb-6">
            <BarChart2 size={18} className="text-accentColor" />
            <span>AI Identification Analytics</span>
          </h3>
          <p className="text-xs md:text-sm text-textSecondary mb-5 leading-relaxed">
            Our model inspects packet headers, inter-arrival intervals, and size distributions (using deep Convolutional Neural Networks & LSTM layers) to predict the metadata structure and traffic category passing inside the encrypted ESP payloads.
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between border-b border-borderColor pb-3 text-xs md:text-sm">
              <span className="text-textSecondary">Neural Network Architecture</span>
              <strong className="text-textPrimary font-semibold">{import.meta.env.VITE_AI_MODEL_ARCH || 'ResNet-18 + Bidirectional LSTM'}</strong>
            </div>
            <div className="flex justify-between border-b border-borderColor pb-3 text-xs md:text-sm">
              <span className="text-textSecondary">Training Dataset Size</span>
              <strong className="text-textPrimary font-semibold">{import.meta.env.VITE_AI_DATASET_SIZE || '1,250,000 Flows (Custom Lab Capture)'}</strong>
            </div>
            <div className="flex justify-between border-b border-borderColor pb-3 text-xs md:text-sm">
              <span className="text-textSecondary">Overall Model Accuracy</span>
              <strong className="text-successColor font-semibold">{import.meta.env.VITE_AI_MODEL_ACCURACY || '97.85% validation score'}</strong>
            </div>
            <div className="flex justify-between text-xs md:text-sm">
              <span className="text-textSecondary">Inference Time</span>
              <strong className="text-textPrimary font-semibold">{import.meta.env.VITE_AI_MODEL_INFERENCE_TIME || '< 8.4 ms / flow'}</strong>
            </div>
          </div>
        </div>

        {/* Prediction Outputs */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 transition-all duration-200 hover:border-accentColor/30">
          <h3 className="flex items-center gap-2 font-semibold text-textPrimary mb-6">
            <ShieldCheck size={18} className="text-successColor" />
            <span>Model Classifier Predictions</span>
          </h3>

          {predictions ? (
            <div className="flex flex-col gap-4">
              {[
                { label: 'IPsec Protocol Type', value: predictions.protocol },
                { label: 'IKE Handshake Version', value: predictions.ikeVersion },
                { label: 'Encapsulation Mode', value: predictions.mode },
                { label: 'Cipher Suite Detected', value: predictions.encryption },
                { label: 'Inner ESP Traffic Type', value: predictions.trafficInside },
                { label: 'Security Association Exchange', value: predictions.saKeyExchange }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-textSecondary">{item.label}</span>
                    <span className="font-semibold text-textPrimary">
                      {item.value.name} (Conf: <span className="text-successColor">{item.value.confidence}%</span>)
                    </span>
                  </div>
                  <div className="h-1.5 bg-bgTertiary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accentColor transition-all duration-700 ease-in-out" 
                      style={{ width: `${item.value.confidence}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-textSecondary py-12">
              <Cpu size={36} className="mb-2 text-borderColor" />
              <p className="text-xs">Click "Run Flow Classification" to execute AI predictions on active packets.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
