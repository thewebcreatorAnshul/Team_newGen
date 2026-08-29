import React, { useState } from 'react';
import Navbar from './components/Navbar';
import DashboardOverview from './components/DashboardOverview';
import TestbedConfigurator from './components/TestbedConfigurator';
import TrafficInspector from './components/TrafficInspector';
import AIEngine from './components/AIEngine';
import SecurityAuditor from './components/SecurityAuditor';
import ReportGenerator from './components/ReportGenerator';
import Terminal from './components/Terminal';
import './App.css';

// Mock function to generate packet traces depending on the active VPN configurations
const generateMockPackets = (config) => {
  const isV6 = config.ipVersion === 'IPv6';
  const srcIp = isV6 ? '2001:db8:85a3::8a2e:370:7334' : '192.168.1.100';
  const destIp = isV6 ? '2001:db8:85a3::8a2e:370:7335' : '10.0.0.2';
  
  const initialPackets = [
    // Phase 1 / Phase 2 Key Exchanges (IKEv2)
    {
      id: 1,
      time: 0.0000,
      srcIp: srcIp,
      destIp: destIp,
      protocol: 'IKEv2',
      length: 340,
      spi: '8a92f0391d8a',
      seq: 1,
      info: `IKE_SA_INIT Request [SA, KE, No, N(NAT_DETECTION_SOURCE_IP)]`,
      hexDump: `0000  00 0a 95 9d 68 16 00 14  22 01 23 45 08 00 45 00   ....h..."..#..E.\n0010  01 5c b4 a2 40 00 40 11  8c a9 c0 a8 01 64 0a 00   .\\..@.@......d..\n0020  00 02 1f 40 1f 40 01 48  00 00 8a 92 f0 39 1d 8a   ...@.@.H.....9..\n0030  00 00 00 00 00 00 00 00  21 20 22 08 00 00 00 00   ........! "...`
    },
    {
      id: 2,
      time: 0.0450,
      srcIp: destIp,
      destIp: srcIp,
      protocol: 'IKEv2',
      length: 380,
      spi: '4f8810abfde2',
      seq: 1,
      info: `IKE_SA_INIT Response [SA, KE, No, N(NAT_DETECTION_DEST_IP)]`,
      hexDump: `0000  00 14 22 01 23 45 00 0a  95 9d 68 16 08 00 45 00   ..".#.....h...E.\n0010  01 84 a5 c1 40 00 40 11  8b af 0a 00 00 02 c0 a8   ....@.@.........\n0020  01 64 1f 40 1f 40 01 6e  00 00 8a 92 f0 39 1d 8a   .d.@.@.n.....9..\n0030  4f 88 10 ab fd e2 21 20  22 20 00 00 00 00 00 00   O.....! " ......`
    },
    {
      id: 3,
      time: 0.0890,
      srcIp: srcIp,
      destIp: destIp,
      protocol: 'IKEv2',
      length: 220,
      spi: '8a92f0391d8a',
      seq: 2,
      info: `IKE_AUTH Request [IDi, CERT, AUTH, SA, TSi, TSr]`,
      hexDump: `0000  00 0a 95 9d 68 16 00 14  22 01 23 45 08 00 45 00   ....h..."..#..E.\n0010  00 e4 b4 a3 40 00 40 11  8c a9 c0 a8 01 64 0a 00   ....@.@......d..\n0020  00 02 1f 40 1f 40 00 d0  00 00 8a 92 f0 39 1d 8a   ...@.@.......9..\n0030  4f 88 10 ab fd e2 2e 20  23 20 00 00 00 01 00 00   O...... # ......`
    },
    {
      id: 4,
      time: 0.1340,
      srcIp: destIp,
      destIp: srcIp,
      protocol: 'IKEv2',
      length: 240,
      spi: '4f8810abfde2',
      seq: 2,
      info: `IKE_AUTH Response [IDr, CERT, AUTH, SA, TSi, TSr]`,
      hexDump: `0000  00 14 22 01 23 45 00 0a  95 9d 68 16 08 00 45 00   ..".#.....h...E.\n0010  00 f8 a5 c2 40 00 40 11  8b af 0a 00 00 02 c0 a8   ....@.@.........\n0020  01 64 1f 40 1f 40 00 e4  00 00 8a 92 f0 39 1d 8a   .d.@.@.......9..\n0030  4f 88 10 ab fd e2 2e 20  23 20 00 00 00 01 00 00   O...... # ......`
    }
  ];

  // Generate payload packets depending on configured traffic profiles (VoIP, WhatsApp, Web, Video, etc.)
  const isEsp = true; // Use ESP encapsulated packet structure
  const protoName = isEsp ? 'ESP' : 'AH';

  const trafficMap = {
    'WhatsApp': { size: 180, info: 'WhatsApp encrypted messaging frame' },
    'VoIP': { size: 240, info: 'RTP stream payload (VoIP call)' },
    'Video Streaming': { size: 1420, info: '4K video streaming fragment (Netflix)' },
    'Web-browsing': { size: 980, info: 'HTTP data chunk exchange' },
    'E-mail': { size: 620, info: 'SMTP/IMAP protocol exchange' },
    'ICMP': { size: 84, info: 'ICMP echo request/reply inside tunnel' }
  };

  const currentTraffic = trafficMap[config.trafficProfile] || { size: 100, info: 'Encrypted tunnel packet' };

  for (let i = 1; i <= 30; i++) {
    const spiVal = 'a78b5c92';
    const seqVal = i;
    const offset = 0.1500 + (i * 0.0125);
    
    // Add jitter
    const timeVal = offset + (Math.sin(i) * 0.003);

    initialPackets.push({
      id: initialPackets.length + 1,
      time: timeVal,
      srcIp: (i % 2 === 0) ? destIp : srcIp,
      destIp: (i % 2 === 0) ? srcIp : destIp,
      protocol: protoName,
      length: currentTraffic.size + 24, // include overhead
      spi: spiVal,
      seq: seqVal,
      info: `ESP (SPI=0x${spiVal}, SEQ=${seqVal}) - ${currentTraffic.info}`,
      hexDump: `0000  00 0a 95 9d 68 16 00 14  22 01 23 45 08 00 45 00   ....h..."..#..E.\n0010  ${(currentTraffic.size + 44).toString(16).padStart(4, '0')} b4 a4 40 00 40 32  8c a9 c0 a8 01 64 0a 00   ..\\..@.@......d..\n0020  00 02 a7 8b 5c 92 ${seqVal.toString(16).padStart(8, '0')} ${Array.from({length: 8}, () => Math.floor(Math.random()*256).toString(16).padStart(2, '0')).join(' ')} \n0030  ${Array.from({length: 16}, () => Math.floor(Math.random()*256).toString(16).padStart(2, '0')).join(' ')}`
    });
  }

  return initialPackets;
};

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [config, setConfig] = useState({
    mode: import.meta.env.VITE_DEFAULT_VPN_MODE || 'Tunnel',
    ipVersion: import.meta.env.VITE_DEFAULT_IP_VERSION || 'IPv4',
    encryption: import.meta.env.VITE_DEFAULT_ENCRYPTION || 'AES-256-GCM',
    keyLength: parseInt(import.meta.env.VITE_DEFAULT_KEY_LENGTH) || 256,
    dhGroup: parseInt(import.meta.env.VITE_DEFAULT_DH_GROUP) || 19,
    pfs: import.meta.env.VITE_DEFAULT_PFS === undefined ? true : (import.meta.env.VITE_DEFAULT_PFS === 'true'),
    trafficProfile: import.meta.env.VITE_DEFAULT_TRAFFIC_PROFILE || 'WhatsApp',
    lifetime: parseInt(import.meta.env.VITE_DEFAULT_LIFETIME) || 28800,
    replayProtection: import.meta.env.VITE_DEFAULT_REPLAY_PROTECTION === undefined ? true : (import.meta.env.VITE_DEFAULT_REPLAY_PROTECTION === 'true')
  });

  const [packets, setPackets] = useState(generateMockPackets(config));
  const [stats, setStats] = useState({
    capturedPacketsCount: packets.length,
    aiModelStatus: import.meta.env.VITE_AI_MODEL_STATUS || 'Ready for inference',
    lastUpdated: new Date().toLocaleTimeString()
  });

  const handleTriggerSimulate = () => {
    const generated = generateMockPackets(config);
    setPackets(generated);
    setStats(prev => ({
      ...prev,
      capturedPacketsCount: generated.length,
      lastUpdated: new Date().toLocaleTimeString()
    }));
  };

  const handleClearPackets = () => {
    setPackets([]);
    setStats(prev => ({
      ...prev,
      capturedPacketsCount: 0
    }));
  };

  const handleTriggerScan = () => {
    setStats(prev => ({
      ...prev,
      aiModelStatus: 'Inference completed (100% confidence)'
    }));
  };

  const activeTunnelsCount = packets.length > 0 ? 1 : 0;
  const packetRate = packets.length > 0 ? 124 : 0;

  return (
    <div className="flex flex-col min-h-screen bg-bgPrimary text-textPrimary">
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        packetRate={packetRate} 
        activeTunnelsCount={activeTunnelsCount} 
      />

      <main className="flex-1">
        {activeTab === 'overview' && (
          <DashboardOverview 
            config={config} 
            stats={stats} 
            setActiveTab={setActiveTab} 
            onAddPackets={handleTriggerSimulate} 
          />
        )}
        
        {activeTab === 'testbed' && (
          <TestbedConfigurator 
            config={config} 
            setConfig={setConfig} 
            onAddPackets={handleTriggerSimulate} 
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'inspector' && (
          <TrafficInspector 
            packets={packets} 
            onClearPackets={handleClearPackets} 
          />
        )}

        {activeTab === 'ai' && (
          <AIEngine 
            config={config} 
            stats={stats} 
            onTriggerScan={handleTriggerScan} 
          />
        )}

        {activeTab === 'auditor' && (
          <SecurityAuditor 
            config={config} 
          />
        )}

        {activeTab === 'reports' && (
          <ReportGenerator 
            config={config} 
          />
        )}

        {activeTab === 'terminal' && (
          <Terminal 
            config={config} 
            setConfig={setConfig} 
            onAddPackets={handleTriggerSimulate} 
            onTriggerScan={handleTriggerScan} 
            setActiveTab={setActiveTab} 
          />
        )}
      </main>

      <footer className="bg-bgSecondary border-t border-borderColor p-4 md:px-8 text-center text-xs text-textSecondary">
        <div>VPN-AI Security Testbed Environment &copy; 2026. For Authorized Laboratory Vulnerability Auditing.</div>
      </footer>
    </div>
  );
}
