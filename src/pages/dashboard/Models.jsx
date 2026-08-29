import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Brain, Cpu, BarChart2, RefreshCw, AlertTriangle, CheckCircle, 
  Settings, Database, Award, Info, ChevronRight, FileText 
} from 'lucide-react';
import LoadingState from '../../components/common/LoadingState';

export default function Models() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isTraining, setIsTraining] = useState(false);

  // Models catalog databases
  const [models, setModels] = useState([
    {
      id: 'm-1',
      name: 'IPsec Protocol Classifier',
      version: 'v2.1',
      arch: 'ResNet-18 + Bidirectional LSTM',
      accuracy: '97.85%',
      precision: '97.60%',
      recall: '97.90%',
      f1Score: '97.75%',
      inferenceTime: '4.2 ms',
      samples: '1,250,000 Flows',
      status: 'Deployed',
      loss: '0.042',
      features: [
        { name: 'Packet Size Histogram', pct: 45 },
        { name: 'Inter-Arrival Time Jitter', pct: 35 },
        { name: 'Directional Burst Ratio', pct: 20}
      ]
    },
    {
      id: 'm-2',
      name: 'IKE Version Classifier',
      version: 'v1.4',
      arch: '1D Convolutional Neural Network',
      accuracy: '95.20%',
      precision: '94.85%',
      recall: '95.30%',
      f1Score: '95.07%',
      inferenceTime: '2.5 ms',
      samples: '800,000 Flows',
      status: 'Active',
      loss: '0.089',
      features: [
        { name: 'Handshake Payload Type', pct: 60 },
        { name: 'Message Exchange Flags', pct: 25 },
        { name: 'SPI Length Headers', pct: 15 }
      ]
    },
    {
      id: 'm-3',
      name: 'Traffic Classification Model',
      version: 'v3.0',
      arch: 'LSTM Sequence Signature model',
      accuracy: '98.10%',
      precision: '98.00%',
      recall: '98.15%',
      f1Score: '98.07%',
      inferenceTime: '8.4 ms',
      samples: '2,500,000 Flows',
      status: 'Deployed',
      loss: '0.038',
      features: [
        { name: 'Sequence packet sizing', pct: 50 },
        { name: 'Temporal burst spacing', pct: 30 },
        { name: 'Entropy distribution', pct: 20 }
      ]
    },
    {
      id: 'm-4',
      name: 'Security Risk Model',
      version: 'v1.0',
      arch: 'Decision Trees Classifier',
      accuracy: '93.45%',
      precision: '93.10%',
      recall: '93.60%',
      f1Score: '93.35%',
      inferenceTime: '1.2 ms',
      samples: '350,000 Flows',
      status: 'Standby',
      loss: '0.124',
      features: [
        { name: 'Cipher Suite Strength', pct: 40 },
        { name: 'PFS Key Exchange check', pct: 35 },
        { name: 'SA Lifetime limits', pct: 25 }
      ]
    }
  ]);

  const triggerTraining = () => {
    setIsTraining(true);
    setTimeout(() => {
      setIsTraining(false);
      setModels(prev => prev.map(m => {
        if (m.id === 'm-1') {
          return { ...m, accuracy: '98.10%', loss: '0.038' };
        }
        return m;
      }));
    }, 2000);
  };

  // ----------------------------------------------------
  // ROUTE 1: Detailed Model Performance Workspace
  // ----------------------------------------------------
  if (id) {
    const currentModel = models.find(m => m.id === id) || models[0];

    return (
      <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
        
        {/* Back navigation header */}
        <div className="flex justify-between items-center">
          <Link to="/dashboard/models" className="text-xs text-accentColor hover:underline">← Back to models dashboard</Link>
          <span className="text-[10px] text-textSecondary font-mono uppercase bg-bgSecondary border border-borderColor py-1 px-3 rounded-lg">
            DEMO ENVIRONMENT: MODEL SIMULATOR
          </span>
        </div>

        {/* Model summary card */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex justify-between items-center flex-wrap gap-4 shadow-xl">
          <div>
            <h1 className="text-lg md:text-xl font-bold text-textPrimary flex items-center gap-2">
              <Brain size={20} className="text-accentColor" />
              <span>{currentModel.name}</span>
            </h1>
            <p className="text-xs text-textSecondary mt-1">Network Architecture: <strong className="text-textPrimary">{currentModel.arch}</strong></p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 rounded bg-successColor/10 border border-successColor/20 text-successColor text-xs font-bold font-sans uppercase">
              {currentModel.status}
            </span>
          </div>
        </div>

        {/* Detailed performance statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Performance metrics grid */}
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col gap-4 shadow-xl">
            <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider border-b border-borderColor pb-3 mb-1">Performance Benchmarks</h3>
            <div className="grid grid-cols-2 gap-3 text-center font-mono text-xs">
              <div className="p-3 bg-bgTertiary/50 rounded border border-borderColor">
                <span className="text-[9px] text-textSecondary block">Validation Accuracy</span>
                <strong className="text-textPrimary text-sm block mt-0.5">{currentModel.accuracy}</strong>
              </div>
              <div className="p-3 bg-bgTertiary/50 rounded border border-borderColor">
                <span className="text-[9px] text-textSecondary block">Loss Rate</span>
                <strong className="text-textPrimary text-sm block mt-0.5">{currentModel.loss}</strong>
              </div>
              <div className="p-3 bg-bgTertiary/50 rounded border border-borderColor">
                <span className="text-[9px] text-textSecondary block">Inference Speed</span>
                <strong className="text-textPrimary text-sm block mt-0.5">{currentModel.inferenceTime}</strong>
              </div>
              <div className="p-3 bg-bgTertiary/50 rounded border border-borderColor">
                <span className="text-[9px] text-textSecondary block">Precision / Recall</span>
                <strong className="text-textPrimary text-[10px] block mt-0.5">{currentModel.precision} / {currentModel.recall}</strong>
              </div>
            </div>
          </div>

          {/* Confusion matrix mockup */}
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col gap-4 shadow-xl">
            <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider border-b border-borderColor pb-3">Confusion Matrix (Normalised)</h3>
            <div className="grid grid-cols-3 gap-1 text-[10px] font-mono text-center">
              <div className="bg-emerald-500/30 border border-emerald-500/40 p-3 rounded font-bold text-emerald-400">98.2%<br /><span className="text-[8px] font-sans font-normal text-textSecondary">ESP</span></div>
              <div className="bg-bgTertiary border border-borderColor/40 p-3 rounded">1.1%</div>
              <div className="bg-bgTertiary border border-borderColor/40 p-3 rounded">0.7%</div>

              <div className="bg-bgTertiary border border-borderColor/40 p-3 rounded">0.5%</div>
              <div className="bg-emerald-500/30 border border-emerald-500/40 p-3 rounded font-bold text-emerald-400">97.8%<br /><span className="text-[8px] font-sans font-normal text-textSecondary">IKE</span></div>
              <div className="bg-bgTertiary border border-borderColor/40 p-3 rounded">1.7%</div>

              <div className="bg-bgTertiary border border-borderColor/40 p-3 rounded">0.2%</div>
              <div className="bg-bgTertiary border border-borderColor/40 p-3 rounded">0.3%</div>
              <div className="bg-emerald-500/30 border border-emerald-500/40 p-3 rounded font-bold text-emerald-400">99.5%<br /><span className="text-[8px] font-sans font-normal text-textSecondary">AH</span></div>
            </div>
          </div>

          {/* Feature Importance */}
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col gap-4 shadow-xl">
            <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider border-b border-borderColor pb-3">Feature Importance Weight</h3>
            <div className="flex flex-col gap-3 font-mono text-[10px] text-textSecondary">
              {currentModel.features.map((feat, idx) => (
                <div key={idx} className="flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span>{feat.name}</span>
                    <strong className="text-textPrimary">{feat.pct}%</strong>
                  </div>
                  <div className="h-1.5 bg-bgTertiary rounded-full overflow-hidden">
                    <div className="h-full bg-accentColor rounded-full" style={{ width: `${feat.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Training metadata specs */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col gap-4 shadow-xl font-mono text-xs">
          <h3 className="font-sans font-bold text-sm text-textPrimary">Neural training history parameters</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-bgTertiary/40 border border-borderColor rounded-lg">
              <span className="text-textSecondary block mb-1">Training Datastore</span>
              <strong className="text-textPrimary">VPN_AI_Flows_Master_V2 (1.25M flows)</strong>
            </div>
            <div className="p-4 bg-bgTertiary/40 border border-borderColor rounded-lg">
              <span className="text-textSecondary block mb-1">Epoch Sweeps</span>
              <strong className="text-textPrimary">150 Epochs (Early stopping: Active)</strong>
            </div>
            <div className="p-4 bg-bgTertiary/40 border border-borderColor rounded-lg">
              <span className="text-textSecondary block mb-1">Validation Split</span>
              <strong className="text-textPrimary">80% Train / 20% Validation split</strong>
            </div>
          </div>
        </div>

      </div>
    );
  }

  // ----------------------------------------------------
  // ROUTE 2: Models Overview Evaluation Dashboard
  // ----------------------------------------------------
  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
      
      {/* Simulation Sandbox Notice Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">AI EVALUATION SANDBOX</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            AI validation accuracy, losses, and inference timings represent simulated pipeline assessments. Deployed model inference is mockup-calculated.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">AI Model Management</h1>
          <p className="text-textSecondary text-sm">Monitor neural network validation accuracies, loss curves, and feature matrices.</p>
        </div>
        <button 
          onClick={triggerTraining}
          disabled={isTraining}
          className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none disabled:opacity-50"
        >
          <RefreshCw size={12} className={isTraining ? 'animate-spin' : ''} />
          <span>{isTraining ? 'Optimizing Weights...' : 'Retrain Classifier'}</span>
        </button>
      </div>

      {/* Model Spec cards list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {models.map(m => (
          <div key={m.id} className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="px-2 py-0.5 rounded text-[8px] bg-accentColor/10 text-accentColor border border-accentColor/20 font-bold uppercase">
                  {m.version}
                </span>
                <span className="text-[10px] text-successColor font-bold font-mono">{m.status}</span>
              </div>
              <h3 className="font-bold text-sm text-textPrimary mb-1 hover:underline">
                <Link to={`/dashboard/models/${m.id}`}>{m.name}</Link>
              </h3>
              <p className="text-[10px] text-textSecondary/80 font-mono mb-4">{m.arch}</p>
            </div>

            <div className="border-t border-borderColor/40 pt-3.5 flex flex-col gap-2 font-mono text-[10px] text-textSecondary">
              <div className="flex justify-between">
                <span>Accuracy:</span>
                <strong className="text-successColor font-bold">{m.accuracy}</strong>
              </div>
              <div className="flex justify-between">
                <span>Inference:</span>
                <strong className="text-textPrimary font-semibold">{m.inferenceTime}</strong>
              </div>
              <div className="flex justify-between">
                <span>Loss Ratio:</span>
                <strong className="text-textPrimary font-semibold">{m.loss}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Accuracy curves graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dynamic Sweep plot */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider">Inference Accuracy Sweep</h3>
            <span className="text-[9px] text-textSecondary/50 font-mono">ResNet-18 classifier v2.1</span>
          </div>

          <div className="h-36 w-full bg-bgTertiary/30 border border-borderColor rounded-lg relative overflow-hidden flex items-end">
            {isTraining ? (
              <LoadingState rows={3} type="table" />
            ) : (
              <>
                <svg className="w-full h-full absolute inset-0" viewBox="0 0 300 100" preserveAspectRatio="none">
                  <polyline fill="none" stroke="#6366f1" strokeWidth="2" points="10,85 50,70 90,55 130,35 160,20 200,15 240,12 280,8" />
                </svg>
                <div className="absolute top-2 left-2 text-[10px] text-successColor font-mono font-bold">Accuracy limit: 98.10%</div>
                <div className="absolute bottom-1 right-2 text-[9px] text-textSecondary/50 font-mono">150 Epochs complete</div>
              </>
            )}
          </div>
        </div>

        {/* Evaluation variables detail cards */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-4 text-xs leading-relaxed text-textSecondary">
          <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider border-b border-borderColor pb-3">Validation Methodology</h3>
          <p>
            Classifier parameters are optimized using stochastic gradient descents. Temporal burst maps parse sequence packets to extract metadata features, preventing model overfitting through dropout layers.
          </p>
          <div className="p-3 bg-bgTertiary border border-borderColor rounded-lg flex items-center gap-2">
            <Award size={16} className="text-accentColor shrink-0" />
            <span className="text-[10px] font-bold">Model is certified compliant against standard RFC 8221 cipher validation rules.</span>
          </div>
        </div>
      </div>

    </div>
  );
}
