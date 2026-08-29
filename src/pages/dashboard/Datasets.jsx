import React, { useState } from 'react';
import { 
  Database, Plus, Search, Download, Trash2, ShieldCheck, 
  BarChart2, Info, Eye, AlertTriangle, FileText, CheckCircle 
} from 'lucide-react';
import Dialog from '../../components/common/Dialog';

export default function Datasets() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [search, setSearch] = useState('');
  
  // Datasets repository lists
  const [datasets, setDatasets] = useState([
    {
      id: 'ds-1',
      name: 'IPsec_IKEv2_Negotiation_Flows.pcap',
      version: 'v2.1',
      samples: '25,000',
      protocols: 'ESP / IKEv2',
      ipv4: true,
      ipv6: false,
      ikev1: false,
      ikev2: true,
      esp: true,
      ah: false,
      mode: 'Tunnel',
      encryption: 'AES-256-GCM',
      classes: 'General Control SA, Diffie-Hellman Exchange',
      created: '2026-08-10',
      size: '142 MB',
      quality: '99.8%',
      split: '80% Train / 20% Test',
      status: 'Verified'
    },
    {
      id: 'ds-2',
      name: 'Encrypted_WhatsApp_Messaging_Signatures.pcap',
      version: 'v1.4',
      samples: '54,000',
      protocols: 'ESP',
      ipv4: true,
      ipv6: true,
      ikev1: false,
      ikev2: false,
      esp: true,
      ah: false,
      mode: 'Tunnel',
      encryption: 'AES-256-CBC',
      classes: 'WhatsApp messaging, small chat bursts',
      created: '2026-08-15',
      size: '280 MB',
      quality: '99.2%',
      split: '75% Train / 25% Test',
      status: 'Verified'
    },
    {
      id: 'ds-3',
      name: 'VoIP_RTP_ESP_Tunnels.pcap',
      version: 'v3.0',
      samples: '110,000',
      protocols: 'ESP',
      ipv4: true,
      ipv6: false,
      ikev1: false,
      ikev2: false,
      esp: true,
      ah: false,
      mode: 'Transport',
      encryption: 'AES-128-GCM',
      classes: 'VoIP Voice calls, RTP streams',
      created: '2026-08-20',
      size: '520 MB',
      quality: '99.5%',
      split: '80% Train / 20% Test',
      status: 'Verified'
    }
  ]);

  const [form, setForm] = useState({
    name: '',
    version: 'v1.0',
    samples: '15,000',
    encryption: 'AES-256-GCM',
    classes: 'General ESP flows'
  });

  const handleUpload = (e) => {
    e.preventDefault();
    const newDs = {
      id: `ds-${datasets.length + 1}`,
      name: form.name,
      version: form.version,
      samples: form.samples,
      protocols: 'ESP / IKEv2',
      ipv4: true,
      ipv6: false,
      ikev1: false,
      ikev2: true,
      esp: true,
      ah: false,
      mode: 'Tunnel',
      encryption: form.encryption,
      classes: form.classes,
      created: new Date().toISOString().split('T')[0],
      size: '45 MB',
      quality: '99.0%',
      split: '80% Train / 20% Test',
      status: 'Verified'
    };
    setDatasets([...datasets, newDs]);
    setIsModalOpen(false);
    setForm({ name: '', version: 'v1.0', samples: '15,000', encryption: 'AES-256-GCM', classes: 'General ESP flows' });
  };

  const filtered = datasets.filter(ds => 
    ds.name.toLowerCase().includes(search.toLowerCase()) ||
    ds.classes.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
      
      {/* Simulation Sandbox Notice Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">DATASET SANDBOX MODE</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            PCAP traces and sample splits are simulated inside local repository namespaces. Validation states confirm mock data parsing integrity.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">PCAP Datasets</h1>
          <p className="text-textSecondary text-sm">Manage trace datasets used for model validation and neural network classification training.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none"
        >
          <Plus size={14} />
          <span>Upload Dataset</span>
        </button>
      </div>

      {/* Dataset Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex flex-col gap-3">
          <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider">Database Totals</span>
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
            <div className="p-3.5 bg-bgTertiary/40 rounded border border-borderColor">
              <span className="text-[9px] text-textSecondary block">Packets</span>
              <strong className="text-textPrimary">1.89 M</strong>
            </div>
            <div className="p-3.5 bg-bgTertiary/40 rounded border border-borderColor">
              <span className="text-[9px] text-textSecondary block">Captures</span>
              <strong className="text-textPrimary">45 Files</strong>
            </div>
            <div className="p-3.5 bg-bgTertiary/40 rounded border border-borderColor">
              <span className="text-[9px] text-textSecondary block">Flows</span>
              <strong className="text-textPrimary">235 K</strong>
            </div>
          </div>
        </div>

        <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex flex-col gap-3">
          <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider">Payload Distribution</span>
          <div className="flex flex-col gap-2 font-mono text-[9px] text-textSecondary">
            <div>
              <div className="flex justify-between"><span>VoIP RTP voice</span><span>55%</span></div>
              <div className="h-1 bg-bgTertiary rounded-full overflow-hidden"><div className="h-full bg-accentColor" style={{ width: '55%' }} /></div>
            </div>
            <div>
              <div className="flex justify-between"><span>Web Browsing</span><span>30%</span></div>
              <div className="h-1 bg-bgTertiary rounded-full overflow-hidden"><div className="h-full bg-emerald-500" style={{ width: '30%' }} /></div>
            </div>
          </div>
        </div>

        <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex flex-col gap-3">
          <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider">Protocol distribution</span>
          <div className="flex flex-col gap-2 font-mono text-[9px] text-textSecondary">
            <div>
              <div className="flex justify-between"><span>ESP Header payloads</span><span>90%</span></div>
              <div className="h-1 bg-bgTertiary rounded-full overflow-hidden"><div className="h-full bg-indigo-500" style={{ width: '90%' }} /></div>
            </div>
            <div>
              <div className="flex justify-between"><span>IKEv2 negotiations</span><span>10%</span></div>
              <div className="h-1 bg-bgTertiary rounded-full overflow-hidden"><div className="h-full bg-cyan-500" style={{ width: '10%' }} /></div>
            </div>
          </div>
        </div>
      </div>

      {/* Dataset main body listing */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Table list */}
        <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-2xl">
          <div className="p-4 border-b border-borderColor">
            <div className="flex items-center gap-2 bg-bgTertiary border border-borderColor rounded-lg py-1.5 px-3 w-72">
              <Search size={14} className="text-textSecondary" />
              <input 
                type="text" 
                placeholder="Search datasets..." 
                className="bg-transparent border-none outline-none text-textPrimary text-xs focus:ring-0 w-full"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="bg-bgTertiary text-textSecondary font-semibold border-b border-borderColor">
                  <th className="py-3 px-4">Dataset File Name</th>
                  <th className="py-3 px-4">Version</th>
                  <th className="py-3 px-4">Samples</th>
                  <th className="py-3 px-4">Encryption Type</th>
                  <th className="py-3 px-4">Validation</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-textPrimary font-mono">
                {filtered.map(ds => (
                  <tr 
                    key={ds.id} 
                    className={`border-b border-borderColor hover:bg-bgTertiary/30 transition-colors cursor-pointer ${
                      selectedDataset?.id === ds.id ? 'bg-accentColor/5' : ''
                    }`}
                    onClick={() => setSelectedDataset(ds)}
                  >
                    <td className="py-3 px-4 font-sans font-semibold flex flex-col gap-1">
                      <div className="flex items-center gap-1.5">
                        <Database size={13} className="text-accentColor shrink-0" />
                        <span>{ds.name}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="px-1.5 py-0.2 rounded bg-accentColor/10 text-accentColor text-[8px] font-bold uppercase border border-accentColor/20">
                          AI Training Dataset
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{ds.version}</td>
                    <td className="py-3 px-4">{ds.samples}</td>
                    <td className="py-3 px-4 text-textSecondary">{ds.encryption}</td>
                    <td className="py-3 px-4 font-sans text-successColor font-bold">{ds.status}</td>
                    <td className="py-3 px-4 text-right font-sans" onClick={(e) => e.stopPropagation()}>
                      <button 
                        onClick={() => setSelectedDataset(ds)}
                        className="p-1 text-textSecondary hover:text-accentColor transition-colors cursor-pointer bg-bgTertiary border border-borderColor rounded mr-1"
                      >
                        <Eye size={12} />
                      </button>
                      <button 
                        onClick={() => setDatasets(datasets.filter(x => x.id !== ds.id))}
                        className="p-1 text-textSecondary hover:text-dangerColor transition-colors cursor-pointer bg-bgTertiary border border-borderColor rounded"
                      >
                        <Trash2 size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dataset Details Pane */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-2xl h-fit flex flex-col gap-4">
          {selectedDataset ? (
            <>
              <div className="flex justify-between items-start border-b border-borderColor pb-3 mb-1">
                <div>
                  <h3 className="font-bold text-xs text-textPrimary leading-snug">{selectedDataset.name}</h3>
                  <span className="text-[10px] text-textSecondary/50 font-mono">Database ID: {selectedDataset.id}</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[9px] bg-successColor/10 text-successColor font-bold">
                  {selectedDataset.status}
                </span>
              </div>

              <div className="flex flex-col gap-3.5 text-xs text-textSecondary leading-relaxed font-sans">
                {/* Metadata */}
                <div>
                  <strong className="text-textPrimary block mb-1">Dataset Metadata</strong>
                  <div className="grid grid-cols-2 gap-3.5 font-mono text-[9px] p-2.5 bg-bgTertiary rounded border border-borderColor">
                    <div>
                      <span>Version</span>
                      <p className="text-textPrimary font-bold">{selectedDataset.version}</p>
                    </div>
                    <div>
                      <span>File Size</span>
                      <p className="text-textPrimary font-bold">{selectedDataset.size}</p>
                    </div>
                    <div>
                      <span>Samples flow count</span>
                      <p className="text-textPrimary font-bold">{selectedDataset.samples}</p>
                    </div>
                    <div>
                      <span>Quality</span>
                      <p className="text-textPrimary font-bold">{selectedDataset.quality}</p>
                    </div>
                  </div>
                </div>

                {/* Train/Test split */}
                <div>
                  <strong className="text-textPrimary block mb-1">Train / Test Split Ratio</strong>
                  <div className="py-2 px-3 bg-bgTertiary rounded border border-borderColor font-mono text-[10px] text-textPrimary">
                    {selectedDataset.split}
                  </div>
                </div>

                {/* Extracted payload classes */}
                <div>
                  <strong className="text-textPrimary block mb-1">Target Payload Classes</strong>
                  <p className="text-[11px] leading-relaxed text-textSecondary">{selectedDataset.classes}</p>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-16 text-textSecondary">
              <Database size={36} className="mx-auto mb-2 text-borderColor animate-pulse" />
              <p className="text-xs">Select a PCAP database trace from the repository list to inspect metadata details, splits, and quality validators.</p>
            </div>
          )}
        </div>
      </div>

      {/* Upload PCAP Dialog modal */}
      <Dialog isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Upload Trace Dataset">
        <form onSubmit={handleUpload} className="flex flex-col gap-4 text-xs font-sans">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Dataset File Name</label>
            <input 
              type="text" 
              className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
              placeholder="Enterprise_IPsec_Gateway.pcap"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Version tag</label>
              <input 
                type="text" 
                className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
                placeholder="v1.0"
                value={form.version}
                onChange={(e) => setForm({ ...form, version: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Encryption cipher</label>
              <select 
                className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none"
                value={form.encryption}
                onChange={(e) => setForm({ ...form, encryption: e.target.value })}
              >
                <option value="AES-256-GCM">AES-256-GCM</option>
                <option value="AES-128-GCM">AES-128-GCM</option>
                <option value="AES-256-CBC">AES-256-CBC</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Target Payload Classes</label>
            <input 
              type="text" 
              className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none focus:border-accentColor"
              placeholder="VoIP, Video Streaming"
              value={form.classes}
              onChange={(e) => setForm({ ...form, classes: e.target.value })}
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-colors border-none cursor-pointer mt-2"
          >
            Upload PCAP Data
          </button>
        </form>
      </Dialog>

    </div>
  );
}
