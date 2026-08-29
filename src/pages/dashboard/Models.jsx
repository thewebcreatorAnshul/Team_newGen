import React, { useState } from 'react';
import { Brain, Cpu, TrendingDown, RefreshCw, BarChart2, Star } from 'lucide-react';
import LoadingState from '../../components/common/LoadingState';

export default function Models() {
  const [isTraining, setIsTraining] = useState(false);
  const [models, setModels] = useState([
    { id: 'm-1', name: 'IPsec_FlowClassifier_ResNetLSTM', version: 'v2.1', arch: 'ResNet-18 + Bidirectional LSTM', accuracy: '97.85%', loss: '0.042', status: 'Deployed' },
    { id: 'm-2', name: 'IKEv2_ParameterAuditor_CNN', version: 'v1.4', arch: '1D Convolutional Neural Network', accuracy: '95.20%', loss: '0.089', status: 'Active' },
    { id: 'm-3', name: 'ESP_PayloadObfuscation_Detector', version: 'v1.0', arch: 'LSTM Signature Model', accuracy: '93.45%', loss: '0.124', status: 'Standby' }
  ]);

  const triggerTraining = () => {
    setIsTraining(true);
    setTimeout(() => {
      setIsTraining(false);
      // Simulating a minor accuracy bump
      setModels(prev => prev.map(m => {
        if (m.id === 'm-1') {
          return { ...m, accuracy: '98.10%', loss: '0.038' };
        }
        return m;
      }));
    }, 2000);
  };

  // SVG Data Points for Loss curve (SaaS quality graph)
  const lossPoints = "10,90 40,75 80,60 120,40 160,25 200,20 240,15 280,12";
  const accuracyPoints = "10,85 40,70 80,55 120,35 160,20 200,15 240,12 280,8";

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">Classifier Models</h1>
          <p className="text-textSecondary text-sm">Manage neural networks trained for encrypted flow signature and compliance identification.</p>
        </div>
        <button 
          onClick={triggerTraining}
          disabled={isTraining}
          className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none disabled:opacity-50"
        >
          <RefreshCw size={14} className={isTraining ? 'animate-spin' : ''} />
          <span>{isTraining ? 'Training Models...' : 'Retrain Active Classifier'}</span>
        </button>
      </div>

      {/* Accuracy & Loss Chart Graphs (Flat SVG styles) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-5">
          <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <TrendingDown size={14} className="text-accentColor" />
            <span>Classifier Training Loss Curve (Cross-Entropy)</span>
          </h3>
          <div className="h-40 w-full bg-bgTertiary/50 border border-borderColor rounded-lg relative flex items-end p-2 overflow-hidden">
            {/* SVG Plot */}
            <svg className="w-full h-full absolute inset-0" viewBox="0 0 300 100" preserveAspectRatio="none">
              <polyline
                fill="none"
                stroke="#6366f1"
                strokeWidth="2"
                points={lossPoints}
              />
              <path
                d="M 10 90 L 40 75 L 80 60 L 120 40 L 160 25 L 200 20 L 240 15 L 280 12 L 280 100 L 10 100 Z"
                fill="rgba(99, 102, 241, 0.05)"
              />
            </svg>
            <div className="absolute top-2 left-2 text-[10px] text-textSecondary/60 font-mono">Loss Value: 0.038</div>
            <div className="absolute bottom-1 right-2 text-[10px] text-textSecondary/60 font-mono">Epoch: 150/150</div>
          </div>
        </div>

        <div className="bg-bgSecondary border border-borderColor rounded-xl p-5">
          <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <BarChart2 size={14} className="text-successColor" />
            <span>Validation Error Rate Trend</span>
          </h3>
          <div className="h-40 w-full bg-bgTertiary/50 border border-borderColor rounded-lg relative flex items-end p-2 overflow-hidden">
            {/* SVG Plot */}
            <svg className="w-full h-full absolute inset-0" viewBox="0 0 300 100" preserveAspectRatio="none">
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                points={accuracyPoints}
              />
              <path
                d="M 10 85 L 40 70 L 80 55 L 120 35 L 160 20 L 200 15 L 240 12 L 280 8 L 280 100 L 10 100 Z"
                fill="rgba(16, 185, 129, 0.05)"
              />
            </svg>
            <div className="absolute top-2 left-2 text-[10px] text-textSecondary/60 font-mono">Error rate: 1.90%</div>
            <div className="absolute bottom-1 right-2 text-[10px] text-textSecondary/60 font-mono">Validation check: Pass</div>
          </div>
        </div>
      </div>

      {/* Model Specifications Grid */}
      <div className="bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-bgTertiary text-textSecondary font-semibold border-b border-borderColor">
                <th className="py-3 px-4">Neural Model Name</th>
                <th className="py-3 px-4">Version</th>
                <th className="py-3 px-4">Network Architecture</th>
                <th className="py-3 px-4">Validation Accuracy</th>
                <th className="py-3 px-4">Loss Ratio</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="text-textPrimary font-mono">
              {isTraining ? (
                <tr>
                  <td colSpan="6" className="p-4">
                    <LoadingState rows={3} type="table" />
                  </td>
                </tr>
              ) : (
                models.map(m => (
                  <tr key={m.id} className="border-b border-borderColor hover:bg-bgTertiary/50 transition-colors">
                    <td className="py-3 px-4 font-sans font-semibold flex items-center gap-2">
                      <Brain size={14} className="text-accentColor shrink-0" />
                      <span>{m.name}</span>
                    </td>
                    <td className="py-3 px-4">{m.version}</td>
                    <td className="py-3 px-4 font-sans text-textSecondary">{m.arch}</td>
                    <td className="py-3 px-4 text-successColor font-bold">{m.accuracy}</td>
                    <td className="py-3 px-4">{m.loss}</td>
                    <td className="py-3 px-4 text-right font-sans">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-successColor/10 border border-successColor/20 text-successColor font-bold">
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
