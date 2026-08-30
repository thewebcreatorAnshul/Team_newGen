import React, { useState, lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import ErrorBoundary from './components/common/ErrorBoundary';
import ProtectedRoute from './components/common/ProtectedRoute';

// Public pages (Lazy loaded)
const Home = lazy(() => import('./pages/public/Home'));
const About = lazy(() => import('./pages/public/About'));
const Features = lazy(() => import('./pages/public/Features'));
const Technology = lazy(() => import('./pages/public/Technology'));
const Architecture = lazy(() => import('./pages/public/Architecture'));
const Documentation = lazy(() => import('./pages/public/Documentation'));
const Contact = lazy(() => import('./pages/public/Contact'));
const Login = lazy(() => import('./pages/public/Login'));
const Register = lazy(() => import('./pages/public/Register'));

// Dashboard layout and common components
import DashboardLayout from './components/common/DashboardLayout';

// Existing dashboard modules
import DashboardOverview from './components/DashboardOverview';
import TestbedConfigurator from './components/TestbedConfigurator';
import TrafficInspector from './components/TrafficInspector';
import AIEngine from './components/AIEngine';
import SecurityAuditor from './components/SecurityAuditor';
import ReportGenerator from './components/ReportGenerator';

// New dashboard pages (Lazy loaded)
const Projects = lazy(() => import('./pages/dashboard/Projects'));
const Datasets = lazy(() => import('./pages/dashboard/Datasets'));
const Models = lazy(() => import('./pages/dashboard/Models'));
const Settings = lazy(() => import('./pages/dashboard/Settings'));
const ThreatMatrix = lazy(() => import('./pages/dashboard/ThreatMatrix'));
const CommandCenter = lazy(() => import('./pages/dashboard/CommandCenter'));

// Error pages (Lazy loaded)
const NotFound = lazy(() => import('./pages/error/NotFound'));
const Forbidden = lazy(() => import('./pages/error/Forbidden'));
const ServerError = lazy(() => import('./pages/error/ServerError'));

import './App.css';

// Mock function to generate packet traces depending on the active VPN configurations
const generateMockPackets = (config) => {
  const isV6 = config.ipVersion === 'IPv6';
  const srcIp = isV6 ? '2001:db8:85a3::8a2e:370:7334' : '192.168.1.100';
  const destIp = isV6 ? '2001:db8:85a3::8a2e:370:7335' : '10.0.0.2';
  
  const initialPackets = [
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

  const protoName = 'ESP';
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
    const timeVal = offset + (Math.sin(i) * 0.003);

    initialPackets.push({
      id: initialPackets.length + 1,
      time: timeVal,
      srcIp: (i % 2 === 0) ? destIp : srcIp,
      destIp: (i % 2 === 0) ? srcIp : destIp,
      protocol: protoName,
      length: currentTraffic.size + 24,
      spi: spiVal,
      seq: seqVal,
      info: `ESP (SPI=0x${spiVal}, SEQ=${seqVal}) - ${currentTraffic.info}`,
      hexDump: `0000  00 0a 95 9d 68 16 00 14  22 01 23 45 08 00 45 00   ....h..."..#..E.\n0010  ${(currentTraffic.size + 44).toString(16).padStart(4, '0')} b4 a4 40 00 40 32  8c a9 c0 a8 01 64 0a 00   ..\\..@.@......d..\n0020  00 02 a7 8b 5c 92 ${seqVal.toString(16).padStart(8, '0')} ${Array.from({length: 8}, () => Math.floor(Math.random()*256).toString(16).padStart(2, '0')).join(' ')} \n0030  ${Array.from({length: 16}, () => Math.floor(Math.random()*256).toString(16).padStart(2, '0')).join(' ')}`
    });
  }

  return initialPackets;
};

export default function App() {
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
  const [isDemoMode, setIsDemoMode] = useState(true);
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

  return (
    <HashRouter>
      <ErrorBoundary>
        <Suspense fallback={
          <div className="min-h-screen bg-bgPrimary text-textSecondary font-mono text-xs flex flex-col justify-center items-center gap-3">
            <div className="w-6.5 h-6.5 border-2 border-accentColor border-t-transparent rounded-full animate-spin"></div>
            <span>Synchronizing CipherScope SOC Suite...</span>
          </div>
        }>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/features" element={<Features />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/technology/architecture" element={<Architecture />} />
            <Route path="/documentation" element={<Documentation />} />
            <Route path="/documentation/:docId" element={<Documentation />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Dashboard Operations Layout */}
            <Route path="/dashboard" element={<DashboardLayout stats={stats} isDemoMode={isDemoMode} onToggleDemoMode={() => setIsDemoMode(!isDemoMode)} />}>
              <Route index element={<Navigate to="overview" replace />} />
              <Route path="overview" element={
                <ProtectedRoute>
                  <DashboardOverview 
                    config={config} 
                    stats={stats} 
                    onAddPackets={handleTriggerSimulate} 
                    isDemoMode={isDemoMode}
                  />
                </ProtectedRoute>
              } />
              <Route path="command-center" element={
                <ProtectedRoute permission="testbed.execute">
                  <CommandCenter />
                </ProtectedRoute>
              } />
              <Route path="projects" element={
                <ProtectedRoute permission="project.read">
                  <Projects isDemoMode={isDemoMode} />
                </ProtectedRoute>
              } />
              <Route path="projects/:projectId" element={
                <ProtectedRoute permission="project.read">
                  <Projects isDemoMode={isDemoMode} />
                </ProtectedRoute>
              } />
              
              <Route path="testbeds" element={
                <ProtectedRoute permission="testbed.read">
                  <TestbedConfigurator 
                    config={config} 
                    setConfig={setConfig} 
                    onAddPackets={handleTriggerSimulate} 
                    isDemoMode={isDemoMode}
                  />
                </ProtectedRoute>
              } />
              <Route path="testbeds/:id" element={
                <ProtectedRoute permission="testbed.read">
                  <TestbedConfigurator 
                    config={config} 
                    setConfig={setConfig} 
                    onAddPackets={handleTriggerSimulate} 
                    isDemoMode={isDemoMode}
                  />
                </ProtectedRoute>
              } />
              
              <Route path="captures" element={
                <ProtectedRoute permission="capture.read">
                  <TrafficInspector 
                    packets={packets} 
                    onClearPackets={handleClearPackets} 
                    isDemoMode={isDemoMode}
                  />
                </ProtectedRoute>
              } />
              <Route path="captures/:id" element={
                <ProtectedRoute permission="capture.read">
                  <TrafficInspector 
                    packets={packets} 
                    onClearPackets={handleClearPackets} 
                    isDemoMode={isDemoMode}
                  />
                </ProtectedRoute>
              } />
              
              <Route path="traffic" element={
                <ProtectedRoute permission="testbed.read">
                  <TestbedConfigurator 
                    config={config} 
                    setConfig={setConfig} 
                    onAddPackets={handleTriggerSimulate} 
                    isDemoMode={isDemoMode}
                  />
                </ProtectedRoute>
              } />
              <Route path="traffic/:id" element={
                <ProtectedRoute permission="testbed.read">
                  <TestbedConfigurator 
                    config={config} 
                    setConfig={setConfig} 
                    onAddPackets={handleTriggerSimulate} 
                    isDemoMode={isDemoMode}
                  />
                </ProtectedRoute>
              } />
              
              <Route path="ai-analysis" element={
                <ProtectedRoute permission="ai.read">
                  <AIEngine 
                    config={config} 
                    stats={stats} 
                    onTriggerScan={handleTriggerScan} 
                    isDemoMode={isDemoMode}
                  />
                </ProtectedRoute>
              } />
              <Route path="ai-analysis/:id" element={
                <ProtectedRoute permission="ai.read">
                  <AIEngine 
                    config={config} 
                    stats={stats} 
                    onTriggerScan={handleTriggerScan} 
                    isDemoMode={isDemoMode}
                  />
                </ProtectedRoute>
              } />
              
              <Route path="security" element={
                <ProtectedRoute permission="security.read">
                  <SecurityAuditor config={config} isDemoMode={isDemoMode} />
                </ProtectedRoute>
              } />
              <Route path="security/:id" element={
                <ProtectedRoute permission="security.read">
                  <SecurityAuditor config={config} isDemoMode={isDemoMode} />
                </ProtectedRoute>
              } />
              <Route path="security/findings" element={
                <ProtectedRoute permission="security.read">
                  <SecurityAuditor config={config} isDemoMode={isDemoMode} />
                </ProtectedRoute>
              } />
              <Route path="security/compliance" element={
                <ProtectedRoute permission="security.read">
                  <SecurityAuditor config={config} isDemoMode={isDemoMode} />
                </ProtectedRoute>
              } />
              <Route path="security/cryptography" element={
                <ProtectedRoute permission="security.read">
                  <SecurityAuditor config={config} isDemoMode={isDemoMode} />
                </ProtectedRoute>
              } />
              <Route path="security/replay" element={
                <ProtectedRoute permission="security.read">
                  <SecurityAuditor config={config} isDemoMode={isDemoMode} />
                </ProtectedRoute>
              } />
              <Route path="security/metadata" element={
                <ProtectedRoute permission="security.read">
                  <SecurityAuditor config={config} isDemoMode={isDemoMode} />
                </ProtectedRoute>
              } />
              
              <Route path="threat-matrix" element={
                <ProtectedRoute permission="security.read">
                  <ThreatMatrix isDemoMode={isDemoMode} />
                </ProtectedRoute>
              } />
              
              <Route path="reports/*" element={
                <ProtectedRoute permission="report.download">
                  <ReportGenerator config={config} isDemoMode={isDemoMode} />
                </ProtectedRoute>
              } />
              
              <Route path="datasets" element={
                <ProtectedRoute permission="dataset.read">
                  <Datasets />
                </ProtectedRoute>
              } />
              <Route path="datasets/:id" element={
                <ProtectedRoute permission="dataset.read">
                  <Datasets />
                </ProtectedRoute>
              } />
              
              <Route path="models" element={
                <ProtectedRoute permission="model.read">
                  <Models />
                </ProtectedRoute>
              } />
              <Route path="models/:id" element={
                <ProtectedRoute permission="model.read">
                  <Models />
                </ProtectedRoute>
              } />
              
              <Route path="settings" element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } />
              <Route path="settings/profile" element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } />
              <Route path="settings/security" element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } />
              <Route path="settings/api" element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } />
              <Route path="settings/notifications" element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } />
            </Route>

            {/* System Error fallbacks */}
            <Route path="/404" element={<NotFound />} />
            <Route path="/403" element={<Forbidden />} />
            <Route path="/500" element={<ServerError />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </HashRouter>
  );
}
