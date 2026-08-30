import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Network, Search, Play, Pause, Square, Trash2, Download, Eye, Cpu, 
  ShieldAlert, Database, Plus, CheckCircle, Info, Calendar, FileText, ChevronRight, Activity 
} from 'lucide-react';
import Dialog from './common/Dialog';
import EmptyState from './common/EmptyState';
import { capturesService } from '../services/apiServices';

export default function TrafficInspector({ packets, onClearPackets, isDemoMode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPacket, setSelectedPacket] = useState(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [form, setForm] = useState({ filename: '', testbed: 'tb-9f8c' });

  // Main capture buffer files datasets
  const [captures, setCaptures] = useState([]);

  useEffect(() => {
    capturesService.getCaptures(isDemoMode).then(data => {
      const mapped = data.map(c => ({
        id: c.id,
        filename: c.filename,
        testbedId: c.testbedId || 'tb-1',
        testbedName: c.testbed || 'Corporate Main Gateway',
        protocol: c.protocol === 'ESP' ? 'ESP / IKEv2' : c.protocol,
        packets: c.packets,
        size: c.size,
        duration: `${c.duration}s`,
        status: c.status,
        created: c.created || '2026-08-30 00:00',
        aiAccuracy: c.aiConfidence || '97.8%',
        securityGrade: c.securityStatus || 'A-'
      }));
      setCaptures(mapped);
    });
  }, [isDemoMode]);

  const handleUploadPcap = (e) => {
    e.preventDefault();
    const newCap = {
      id: `cap-${Math.random().toString(16).substring(2, 5)}`,
      filename: form.filename || 'uploaded_capture.pcap',
      testbedId: form.testbed,
      testbedName: form.testbed === 'tb-9f8c' ? 'Primary Gateway Audit Scope' : 'Legacy Branch Connection',
      protocol: 'ESP / IKEv2',
      packets: 34,
      size: '40 KB',
      duration: '3.0s',
      status: 'Captured',
      created: new Date().toISOString().replace('T', ' ').substring(0, 16),
      aiAccuracy: '96.5%',
      securityGrade: 'B+'
    };
    setCaptures([newCap, ...captures]);
    setIsUploadOpen(false);
    setForm({ filename: '', testbed: 'tb-9f8c' });
  };

  const getBadgeClass = (proto) => {
    const base = "px-2 py-0.5 rounded font-bold text-[10px]";
    switch(proto.toLowerCase()) {
      case 'ikev2': return `${base} bg-blue-500/10 text-blue-400 border border-blue-500/20`;
      case 'esp': return `${base} bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`;
      case 'ah': return `${base} bg-amber-500/10 text-amber-400 border border-amber-500/20`;
      case 'icmp': return `${base} bg-rose-500/10 text-rose-400 border border-rose-500/20`;
      default: return `${base} bg-purple-500/10 text-purple-400 border border-purple-500/20`;
    }
  };

  // ----------------------------------------------------
  // ROUTE 1: Capture Detail View (/dashboard/captures/:id)
  // ----------------------------------------------------
  if (id) {
    const currentCapture = captures.find(c => c.id === id) || captures[0];
    const isV6 = false; // Mock trace mapping
    const srcIp = isV6 ? '2001:db8:85a3::8a2e:370:7334' : '192.168.1.100';
    const destIp = isV6 ? '2001:db8:85a3::8a2e:370:7335' : '10.0.0.2';

    return (
      <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
        
        {/* Breadcrumb back navigation */}
        <div className="flex justify-between items-center">
          <Link to="/dashboard/captures" className="text-xs text-accentColor hover:underline">← Back to capture repository</Link>
          <span className="text-[10px] text-textSecondary font-mono uppercase bg-bgSecondary border border-borderColor py-1 px-3 rounded-lg">
            SIMULATION MODE: PCAP SANDBOX
          </span>
        </div>

        {/* Capture Summary header card */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex justify-between items-center flex-wrap gap-4">
          <div>
            <h1 className="text-lg md:text-xl font-bold text-textPrimary flex items-center gap-2">
              <Network size={20} className="text-accentColor" />
              <span>{currentCapture.filename}</span>
            </h1>
            <p className="text-xs text-textSecondary mt-1">Associated Testbed Scope: <strong className="text-textPrimary">{currentCapture.testbedName}</strong></p>
          </div>
          <div className="flex gap-2">
            <button className="py-1.5 px-4 rounded-lg text-xs font-semibold border border-borderColor bg-bgTertiary text-textPrimary hover:bg-borderColor transition-all cursor-pointer">
              Download PCAP
            </button>
            <button 
              onClick={() => navigate('/dashboard/ai-analysis')}
              className="py-1.5 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none"
            >
              Run AI Engine
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap border-b border-borderColor gap-2">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'packets', label: 'Captured Packets' },
            { id: 'metadata', label: 'Trace Metadata' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-4 text-xs font-bold border-b-2 cursor-pointer transition-all ${
                activeTab === tab.id 
                  ? 'border-accentColor text-textPrimary' 
                  : 'border-transparent text-textSecondary hover:text-textPrimary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Overview Panel */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-6">
            {/* Metric grid counts */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { label: 'Total Packets', count: 34 },
                { label: 'Encrypted Packets', count: 30 },
                { label: 'IKE Handshakes', count: 4 },
                { label: 'ESP Payload', count: 30 },
                { label: 'AH Header', count: 0 }
              ].map((m, idx) => (
                <div key={idx} className="bg-bgSecondary border border-borderColor rounded-xl p-4 text-center">
                  <span className="text-[10px] text-textSecondary uppercase font-bold block mb-1">{m.label}</span>
                  <strong className="text-xl font-bold text-textPrimary block">{m.count}</strong>
                </div>
              ))}
            </div>

            {/* Packet timeline visualization */}
            <div className="bg-bgSecondary border border-borderColor rounded-xl p-5">
              <h4 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-4">Packet Timestamp Timeline (Jitter check)</h4>
              <div className="h-16 w-full bg-bgTertiary/30 border border-borderColor rounded-lg relative flex items-center px-4 overflow-hidden">
                {/* Horizontal time line */}
                <div className="w-full h-0.5 bg-borderColor relative">
                  {/* Mock tick marks */}
                  {Array.from({ length: 25 }).map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`absolute w-1 h-3 -top-1 bg-accentColor rounded-full cursor-pointer hover:scale-125 transition-transform ${
                        idx % 3 === 0 ? 'h-4 -top-1.5 bg-emerald-500' : ''
                      }`}
                      style={{ left: `${idx * 4}%` }}
                      title={`Packet Frame time offset: ${(idx * 0.125).toFixed(4)}s`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Protocol share distribution */}
            <div className="bg-bgSecondary border border-borderColor rounded-xl p-5">
              <h4 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-4">Protocol Volume Distribution</h4>
              <div className="flex flex-col gap-2.5 font-mono text-[10px]">
                <div>
                  <div className="flex justify-between text-textSecondary mb-0.5"><span>ESP (Encapsulating Security Payload)</span><span>88.2%</span></div>
                  <div className="h-2 bg-bgTertiary rounded-full overflow-hidden"><div className="h-full bg-emerald-500" style={{ width: '88.2%' }} /></div>
                </div>
                <div>
                  <div className="flex justify-between text-textSecondary mb-0.5"><span>IKEv2 (Key exchange control)</span><span>11.8%</span></div>
                  <div className="h-2 bg-bgTertiary rounded-full overflow-hidden"><div className="h-full bg-blue-500" style={{ width: '11.8%' }} /></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Captured Packets (Wireshark layout) */}
        {activeTab === 'packets' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-320px)] min-h-[500px]">
            {/* Packet Table List */}
            <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl overflow-hidden flex flex-col">
              <div className="flex-1 overflow-y-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-bgTertiary text-textSecondary font-semibold border-b border-borderColor">
                      <th className="py-2.5 px-4 sticky top-0 bg-bgTertiary">No.</th>
                      <th className="py-2.5 px-4 sticky top-0 bg-bgTertiary">Time</th>
                      <th className="py-2.5 px-4 sticky top-0 bg-bgTertiary">Source IP</th>
                      <th className="py-2.5 px-4 sticky top-0 bg-bgTertiary">Destination IP</th>
                      <th className="py-2.5 px-4 sticky top-0 bg-bgTertiary">Protocol</th>
                      <th className="py-2.5 px-4 sticky top-0 bg-bgTertiary">Length</th>
                    </tr>
                  </thead>
                  <tbody className="text-textPrimary font-mono">
                    {packets.map((pkt) => (
                      <tr 
                        key={pkt.id} 
                        className={`cursor-pointer transition-colors hover:bg-accentColor/5 ${selectedPacket?.id === pkt.id ? 'bg-accentColor/15' : ''}`}
                        onClick={() => setSelectedPacket(pkt)}
                      >
                        <td className="py-2 px-4 border-b border-borderColor">{pkt.id}</td>
                        <td className="py-2 px-4 border-b border-borderColor">{pkt.time.toFixed(4)}</td>
                        <td className="py-2 px-4 border-b border-borderColor">{pkt.srcIp}</td>
                        <td className="py-2 px-4 border-b border-borderColor">{pkt.destIp}</td>
                        <td className="py-2 px-4 border-b border-borderColor">
                          <span className={getBadgeClass(pkt.protocol)}>
                            {pkt.protocol}
                          </span>
                        </td>
                        <td className="py-2 px-4 border-b border-borderColor">{pkt.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Packet details drawer pane */}
            <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 overflow-y-auto flex flex-col gap-4">
              {selectedPacket ? (
                <>
                  <h3 className="m-0 text-sm font-bold flex items-center gap-2 text-textPrimary">
                    <Eye size={18} className="text-accentColor" />
                    <span>Frame {selectedPacket.id} Details</span>
                  </h3>

                  <div className="flex flex-col gap-3 text-xs leading-relaxed font-mono text-textSecondary">
                    <div className="border-b border-borderColor pb-3">
                      <strong className="text-textPrimary font-sans block mb-1">Ethernet II Layer</strong>
                      <div className="pl-3">
                        Src MAC: 00:0a:95:9d:68:16 <br />
                        Dst MAC: 00:14:22:01:23:45
                      </div>
                    </div>

                    <div className="border-b border-borderColor pb-3">
                      <strong className="text-textPrimary font-sans block mb-1">Internet Protocol (IPv4/v6)</strong>
                      <div className="pl-3">
                        Source: {selectedPacket.srcIp} <br />
                        Destination: {selectedPacket.destIp} <br />
                        TTL: 64 | Header Length: 20 bytes
                      </div>
                    </div>

                    <div className="border-b border-borderColor pb-3">
                      <strong className="text-textPrimary font-sans block mb-1">
                        {selectedPacket.protocol === 'ESP' ? 'ESP Protocol' : 'IKEv2 Protocol'}
                      </strong>
                      <div className="pl-3">
                        {selectedPacket.protocol === 'ESP' ? (
                          <>
                            SPI (Security Parameter): 0x{selectedPacket.spi} <br />
                            Sequence Number: {selectedPacket.seq} <br />
                            ESP Payload: Encrypted
                          </>
                        ) : (
                          <>
                            SPI Initiator: 0x8a92f0391d8a <br />
                            SPI Responder: 0x4f8810abfde2
                          </>
                        )}
                      </div>
                    </div>

                    <div>
                      <strong className="text-textPrimary font-sans block mb-2">Hex Payload</strong>
                      <div className="text-[10px] bg-bgPrimary border border-borderColor rounded-lg p-3 text-emerald-400 whitespace-pre-wrap break-all max-h-[140px] overflow-y-auto">
                        {selectedPacket.hexDump}
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-textSecondary py-8">
                  <Eye size={36} className="mb-2 text-borderColor animate-pulse" />
                  <p className="text-xs">Select a packet from the list to analyze low-level attributes and hex traces.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Trace Metadata */}
        {activeTab === 'metadata' && (
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 font-mono text-xs flex flex-col gap-4">
            <h3 className="font-sans font-bold text-sm text-textPrimary">PCAP File Diagnostics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-bgTertiary/40 rounded-lg border border-borderColor flex flex-col gap-2">
                <span className="text-textSecondary">Packet Capture Standard</span>
                <strong className="text-textPrimary">PCAP-NG Format (Nanosecond resolution)</strong>
              </div>
              <div className="p-4 bg-bgTertiary/40 rounded-lg border border-borderColor flex flex-col gap-2">
                <span className="text-textSecondary">Capture Interface mapping</span>
                <strong className="text-textPrimary">Interface ipsec0 (Mock Loopback)</strong>
              </div>
            </div>
          </div>
        )}

      </div>
    );
  }

  // ----------------------------------------------------
  // ROUTE 2: Capture Management List View (/dashboard/captures)
  // ----------------------------------------------------
  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">Packet Capture Repository</h1>
          <p className="text-textSecondary text-sm">Upload trace datastores or audit generated IPsec configurations.</p>
        </div>
        <button 
          onClick={() => setIsUploadOpen(true)}
          className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none"
        >
          <Plus size={14} />
          <span>Upload PCAP File</span>
        </button>
      </div>

      {/* PCAP listings grid */}
      <div className="bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-borderColor">
          <div className="flex items-center gap-2 bg-bgTertiary border border-borderColor rounded-lg py-1.5 px-3 w-72">
            <Search size={14} className="text-textSecondary" />
            <input 
              type="text" 
              placeholder="Search traces..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-textPrimary text-xs focus:ring-0 w-full"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-bgTertiary text-textSecondary font-semibold border-b border-borderColor">
                <th className="py-3 px-4">Capture ID</th>
                <th className="py-3 px-4">Filename</th>
                <th className="py-3 px-4">Associated Testbed</th>
                <th className="py-3 px-4">Protocol</th>
                <th className="py-3 px-4">Packets</th>
                <th className="py-3 px-4">Size</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">AI Accuracy</th>
                <th className="py-3 px-4">Security</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-textPrimary font-mono">
              {captures
                .filter(c => c.filename.toLowerCase().includes(searchQuery.toLowerCase()))
                .map(c => (
                  <tr key={c.id} className="border-b border-borderColor hover:bg-bgTertiary/30 transition-colors">
                    <td className="py-3 px-4 font-bold">{c.id}</td>
                    <td className="py-3 px-4 font-sans font-semibold text-accentColor hover:underline">
                      <Link to={`/dashboard/captures/${c.id}`}>{c.filename}</Link>
                    </td>
                    <td className="py-3 px-4 font-sans text-textSecondary">{c.testbedName}</td>
                    <td className="py-3 px-4">{c.protocol}</td>
                    <td className="py-3 px-4">{c.packets}</td>
                    <td className="py-3 px-4">{c.size}</td>
                    <td className="py-3 px-4">{c.duration}</td>
                    <td className="py-3 px-4 text-successColor font-bold">{c.aiAccuracy}</td>
                    <td className="py-3 px-4 font-sans">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-successColor/10 border border-successColor/20 text-successColor font-bold">
                        Grade {c.securityGrade}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-sans">
                      <button 
                        onClick={() => navigate(`/dashboard/captures/${c.id}`)}
                        className="p-1 text-textSecondary hover:text-accentColor transition-colors cursor-pointer bg-bgTertiary border border-borderColor rounded mr-1"
                        title="View Packet Details"
                      >
                        <Eye size={12} />
                      </button>
                      <button 
                        onClick={() => setCaptures(captures.filter(x => x.id !== c.id))}
                        className="p-1 text-textSecondary hover:text-dangerColor transition-colors cursor-pointer bg-bgTertiary border border-borderColor rounded"
                        title="Delete Trace"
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

      {/* Upload PCAP Dialog Form */}
      <Dialog isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} title="Upload Capture Trace Datastore">
        <form onSubmit={handleUploadPcap} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">PCAP Filename</label>
            <input 
              type="text" 
              className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor"
              placeholder="Enterprise_IPsec_Trace.pcap"
              value={form.filename}
              onChange={(e) => setForm({ ...form, filename: e.target.value })}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Associate Testbed</label>
            <select 
              className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs cursor-pointer outline-none focus:border-accentColor"
              value={form.testbed}
              onChange={(e) => setForm({ ...form, testbed: e.target.value })}
            >
              <option value="tb-9f8c">Primary Gateway Audit Scope</option>
              <option value="tb-4a7b">Legacy Branch Connection</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="w-full py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-colors border-none cursor-pointer mt-2"
          >
            Flush uploaded PCAP file
          </button>
        </form>
      </Dialog>
    </div>
  );
}
