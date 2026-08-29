import React, { useState } from 'react';
import { Database, Plus, Search, Download, Trash2, ArrowUpRight } from 'lucide-react';
import Dialog from '../../components/common/Dialog';

export default function Datasets() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [datasets, setDatasets] = useState([
    { id: 'ds-1', name: 'IPsec_IKEv2_Negotiation_Flows.pcap', size: '142 MB', flows: '25,000', created: '2026-08-10', classes: 'IKEv2, DH-Groups' },
    { id: 'ds-2', name: 'Encrypted_WhatsApp_Messaging_Signatures.pcap', size: '280 MB', flows: '54,000', created: '2026-08-15', classes: 'WhatsApp Messaging' },
    { id: 'ds-3', name: 'VoIP_RTP_ESP_Tunnels.pcap', size: '520 MB', flows: '110,000', created: '2026-08-20', classes: 'VoIP Voice Calling' }
  ]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', size: '', flows: '', classes: '' });

  const handleUpload = (e) => {
    e.preventDefault();
    const newDs = {
      id: `ds-${datasets.length + 1}`,
      name: form.name,
      size: form.size || '45 MB',
      flows: form.flows || '10,000',
      created: new Date().toISOString().split('T')[0],
      classes: form.classes || 'General ESP'
    };
    setDatasets([...datasets, newDs]);
    setIsModalOpen(false);
    setForm({ name: '', size: '', flows: '', classes: '' });
  };

  const filtered = datasets.filter(ds => 
    ds.name.toLowerCase().includes(search.toLowerCase()) ||
    ds.classes.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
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

      <div className="bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-xl mb-6">
        <div className="p-4 border-b border-borderColor flex justify-between items-center flex-wrap gap-3">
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
                <th className="py-3 px-4">Dataset Name</th>
                <th className="py-3 px-4">File Size</th>
                <th className="py-3 px-4">Flow Count</th>
                <th className="py-3 px-4">Signature Classes</th>
                <th className="py-3 px-4">Date Added</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-textPrimary font-mono">
              {filtered.map(ds => (
                <tr key={ds.id} className="border-b border-borderColor hover:bg-bgTertiary/50 transition-colors">
                  <td className="py-3 px-4 font-sans font-semibold flex items-center gap-2">
                    <Database size={14} className="text-accentColor shrink-0" />
                    <span>{ds.name}</span>
                  </td>
                  <td className="py-3 px-4">{ds.size}</td>
                  <td className="py-3 px-4">{ds.flows}</td>
                  <td className="py-3 px-4 font-sans text-textSecondary">{ds.classes}</td>
                  <td className="py-3 px-4 font-sans text-textSecondary">{ds.created}</td>
                  <td className="py-3 px-4 text-right font-sans">
                    <button className="p-1 text-textSecondary hover:text-accentColor transition-colors cursor-pointer bg-bgTertiary border border-borderColor rounded mr-1">
                      <Download size={13} />
                    </button>
                    <button 
                      onClick={() => setDatasets(datasets.filter(x => x.id !== ds.id))}
                      className="p-1 text-textSecondary hover:text-dangerColor transition-colors cursor-pointer bg-bgTertiary border border-borderColor rounded"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-textSecondary font-sans">No PCAP traces found matching search filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Upload Trace Dataset">
        <form onSubmit={handleUpload} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Dataset File Name</label>
            <input 
              type="text" 
              className="w-full py-2 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors"
              placeholder="Enterprise_IPsec_Gateway.pcap"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Target Payload Classes</label>
            <input 
              type="text" 
              className="w-full py-2 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors"
              placeholder="VoIP, Video Streaming"
              value={form.classes}
              onChange={(e) => setForm({ ...form, classes: e.target.value })}
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all border-none cursor-pointer"
          >
            Upload PCAP Data
          </button>
        </form>
      </Dialog>
    </div>
  );
}
