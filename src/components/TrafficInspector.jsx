import React, { useState } from 'react';
import { Search, Eye, Filter, Trash2 } from 'lucide-react';
import EmptyState from './common/EmptyState';

export default function TrafficInspector({ packets, onClearPackets }) {
  const [selectedPacket, setSelectedPacket] = useState(null);
  const [filterProtocol, setFilterProtocol] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter packet list
  const filteredPackets = packets.filter(pkt => {
    const matchesProto = filterProtocol === 'ALL' || pkt.protocol === filterProtocol;
    const matchesSearch = pkt.srcIp.includes(searchQuery) || 
                          pkt.destIp.includes(searchQuery) || 
                          pkt.info.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProto && matchesSearch;
  });

  const selectRow = (pkt) => {
    setSelectedPacket(pkt);
  };

  const getBadgeClass = (proto) => {
    const base = "px-2 py-0.5 rounded font-bold text-[10px]";
    switch(proto.toLowerCase()) {
      case 'ikev2': return `${base} bg-blue-500/15 text-blue-400`;
      case 'esp': return `${base} bg-emerald-500/15 text-emerald-400`;
      case 'ah': return `${base} bg-amber-500/15 text-amber-400`;
      case 'icmp': return `${base} bg-rose-500/15 text-rose-400`;
      default: return `${base} bg-purple-500/15 text-purple-400`;
    }
  };

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">Trace Inspector</h1>
          <p className="text-textSecondary text-sm">Examine PCAP traces, IKE handshakes, ESP tunnels, and hex payload dumps in real-time.</p>
        </div>
        <button className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-semibold cursor-pointer border border-borderColor bg-bgTertiary text-dangerColor hover:bg-red-500/10 transition-colors" onClick={onClearPackets}>
          <Trash2 size={16} />
          <span>Clear Trace Buffer</span>
        </button>
      </div>

      {/* Filter and search bar */}
      <div className="bg-bgSecondary border border-borderColor rounded-xl p-4 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex-1 w-full md:w-auto flex gap-2 items-center bg-bgTertiary py-2 px-3 rounded-lg border border-borderColor">
          <Search size={16} className="text-textSecondary" />
          <input 
            type="text" 
            placeholder="Search IP, packet info..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-textPrimary w-full text-xs md:text-sm focus:ring-0"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <span className="flex items-center gap-1 text-xs text-textSecondary mr-2">
            <Filter size={14} />
            <span>Protocol:</span>
          </span>
          {['ALL', 'IKEv2', 'ESP', 'AH', 'TCP', 'ICMP'].map(proto => (
            <button 
              key={proto}
              className={`py-1 px-3 rounded text-xs font-semibold cursor-pointer transition-all border ${
                filterProtocol === proto 
                  ? 'bg-accentColor border-accentColor text-white' 
                  : 'bg-bgTertiary border-borderColor text-textPrimary hover:bg-borderColor'
              }`}
              onClick={() => setFilterProtocol(proto)}
            >
              {proto}
            </button>
          ))}
        </div>
      </div>

      {/* Main Wireshark inspector layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-240px)] min-h-[550px]">
        {/* Packet Table List */}
        <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr>
                  <th className="bg-bgTertiary py-2.5 px-4 font-semibold text-textSecondary border-b border-borderColor sticky top-0">No.</th>
                  <th className="bg-bgTertiary py-2.5 px-4 font-semibold text-textSecondary border-b border-borderColor sticky top-0">Time</th>
                  <th className="bg-bgTertiary py-2.5 px-4 font-semibold text-textSecondary border-b border-borderColor sticky top-0">Source IP</th>
                  <th className="bg-bgTertiary py-2.5 px-4 font-semibold text-textSecondary border-b border-borderColor sticky top-0">Destination IP</th>
                  <th className="bg-bgTertiary py-2.5 px-4 font-semibold text-textSecondary border-b border-borderColor sticky top-0">Protocol</th>
                  <th className="bg-bgTertiary py-2.5 px-4 font-semibold text-textSecondary border-b border-borderColor sticky top-0">Length</th>
                  <th className="bg-bgTertiary py-2.5 px-4 font-semibold text-textSecondary border-b border-borderColor sticky top-0">Info</th>
                </tr>
              </thead>
              <tbody>
                {filteredPackets.map((pkt) => (
                  <tr 
                    key={pkt.id} 
                    className={`cursor-pointer transition-colors hover:bg-accentColor/5 ${selectedPacket?.id === pkt.id ? 'bg-accentColor/15' : ''}`}
                    onClick={() => selectRow(pkt)}
                  >
                    <td className="py-2 px-4 border-b border-borderColor text-textPrimary font-mono">{pkt.id}</td>
                    <td className="py-2 px-4 border-b border-borderColor text-textPrimary font-mono">{pkt.time.toFixed(4)}</td>
                    <td className="py-2 px-4 border-b border-borderColor text-textPrimary font-mono">{pkt.srcIp}</td>
                    <td className="py-2 px-4 border-b border-borderColor text-textPrimary font-mono">{pkt.destIp}</td>
                    <td className="py-2 px-4 border-b border-borderColor">
                      <span className={getBadgeClass(pkt.protocol)}>
                        {pkt.protocol}
                      </span>
                    </td>
                    <td className="py-2 px-4 border-b border-borderColor text-textPrimary font-mono">{pkt.length}</td>
                    <td className="py-2 px-4 border-b border-borderColor text-textPrimary font-mono truncate max-w-[200px]">{pkt.info}</td>
                  </tr>
                ))}
                {filteredPackets.length === 0 && (
                  <tr>
                    <td colSpan="7" className="p-8">
                      <EmptyState 
                        title="No Packets Captured" 
                        message="The trace buffer is currently empty. Run the VPN Testbed simulator or type commands in the Retro CLI to inject frames."
                      />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Packet details */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 overflow-y-auto flex flex-col gap-4">
          {selectedPacket ? (
            <>
              <h3 className="m-0 text-sm font-bold flex items-center gap-2 text-textPrimary">
                <Eye size={18} className="text-accentColor" />
                <span>Frame {selectedPacket.id} Details</span>
              </h3>

              <div className="flex flex-col gap-3 text-xs leading-relaxed">
                <div className="border-b border-borderColor pb-3">
                  <strong className="text-textPrimary block mb-1">Ethernet II Link Layer</strong>
                  <div className="pl-3 text-textSecondary font-mono">
                    Src MAC: 00:0a:95:9d:68:16 <br />
                    Dst MAC: 00:14:22:01:23:45
                  </div>
                </div>

                <div className="border-b border-borderColor pb-3">
                  <strong className="text-textPrimary block mb-1">Internet Protocol</strong>
                  <div className="pl-3 text-textSecondary font-mono">
                    Source: {selectedPacket.srcIp} <br />
                    Destination: {selectedPacket.destIp} <br />
                    TTL: 64 | Header Length: 20 bytes
                  </div>
                </div>

                <div className="border-b border-borderColor pb-3">
                  <strong className="text-textPrimary block mb-1">
                    {selectedPacket.protocol === 'ESP' ? 'Encapsulating Security Payload (ESP)' :
                     selectedPacket.protocol === 'IKEv2' ? 'Internet Key Exchange Protocol (IKEv2)' :
                     selectedPacket.protocol === 'AH' ? 'Authentication Header (AH)' : 'Payload Transport Protocol'}
                  </strong>
                  <div className="pl-3 text-textSecondary font-mono">
                    {selectedPacket.protocol === 'ESP' ? (
                      <>
                        Security Parameters Index (SPI): 0x{selectedPacket.spi} <br />
                        Sequence Number: {selectedPacket.seq} <br />
                        ESP Payload Length: {selectedPacket.length - 24} bytes
                      </>
                    ) : selectedPacket.protocol === 'IKEv2' ? (
                      <>
                        Initiator SPI: 0x8a92f0391d8a <br />
                        Responder SPI: 0x4f8810abfde2 <br />
                        Exchange Type: IKE_AUTH (35)
                      </>
                    ) : (
                      <>
                        Protocol Info: {selectedPacket.info} <br />
                        Frame Length: {selectedPacket.length} bytes
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <strong className="text-textPrimary block mb-2">Hexadecimal Payload Dump</strong>
                  <div className="font-mono text-[10px] bg-bgPrimary border border-borderColor rounded-lg p-3 text-emerald-400 whitespace-pre-wrap break-all max - h - [160px] overflow-y-auto">
                    {selectedPacket.hexDump}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-textSecondary py-8">
              <Eye size={36} className="mb-2 text-borderColor" />
              <p className="text-xs">Select a packet from the list to analyze low-level attributes and hex traces.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
