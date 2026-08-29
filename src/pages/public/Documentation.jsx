import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Shield, BookOpen, Terminal, Code, Settings, Search, 
  ChevronRight, ArrowLeft, ArrowRight, Copy, Check, Server, Network, Cpu, ShieldAlert, FileText 
} from 'lucide-react';

export default function Documentation() {
  const { docId = 'getting-started' } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedText, setCopiedText] = useState('');

  // Sidebar list index
  const docPages = [
    { id: 'getting-started', title: 'Getting Started', category: 'Overview' },
    { id: 'architecture', title: 'Platform Architecture', category: 'Overview' },
    { id: 'vpn-testbed', title: 'VPN Testbed Configuration', category: 'Lab Environment' },
    { id: 'ipsec', title: 'IPsec Protocol Baselines', category: 'Cryptography' },
    { id: 'ike', title: 'IKE Handshake Negotiations', category: 'Cryptography' },
    { id: 'esp', title: 'ESP Header Encapsulation', category: 'Cryptography' },
    { id: 'ah', title: 'AH Authentication Headers', category: 'Cryptography' },
    { id: 'traffic-analysis', title: 'Traffic Flow Capture', category: 'Diagnostics' },
    { id: 'ai-engine', title: 'AI Classifier Models', category: 'AI Intelligence' },
    { id: 'security-assessment', title: 'Security Compliance Auditing', category: 'Auditing' },
    { id: 'reports', title: 'Executive Report Exports', category: 'Auditing' },
    { id: 'datasets', title: 'Datasets Ingestion spec', category: 'Resources' },
    { id: 'api', title: 'REST API integrations', category: 'Resources' }
  ];

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedText(key);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const getPageNav = () => {
    const idx = docPages.findIndex(p => p.id === docId);
    return {
      prev: idx > 0 ? docPages[idx - 1] : null,
      next: idx < docPages.length - 1 ? docPages[idx + 1] : null
    };
  };

  const { prev, next } = getPageNav();

  const filteredPages = docPages.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-bgPrimary text-textPrimary flex flex-col font-sans select-none">
      {/* Navbar */}
      <nav className="h-16 border-b border-borderColor bg-bgSecondary/85 backdrop-blur px-6 lg:px-12 flex justify-between items-center fixed top-0 left-0 right-0 z-50">
        <Link to="/" className="flex items-center gap-2">
          <Shield size={20} className="text-accentColor" />
          <span className="font-extrabold text-base tracking-tight text-textPrimary">CipherScope Docs</span>
        </Link>
        <div className="flex gap-3">
          <Link to="/" className="py-1.5 px-4 rounded-lg text-xs font-semibold hover:bg-bgTertiary text-textPrimary transition-all">Home</Link>
          <Link to="/dashboard/overview" className="py-1.5 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all">Console</Link>
        </div>
      </nav>

      {/* Main layout container */}
      <div className="flex pt-16 flex-1 max-w-6xl mx-auto w-full relative">
        {/* Left sidebar navigation */}
        <aside className="w-64 border-r border-borderColor p-5 flex flex-col gap-4 fixed bottom-0 top-16 left-[max(0px,calc((100vw-1152px)/2))] z-10 overflow-y-auto hidden md:flex bg-bgPrimary">
          {/* Search bar */}
          <div className="flex items-center gap-2 bg-bgSecondary border border-borderColor rounded-lg py-1 px-2 text-xs">
            <Search size={12} className="text-textSecondary" />
            <input 
              type="text" 
              placeholder="Search guides..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-textPrimary text-xs focus:ring-0 w-full"
            />
          </div>

          <div className="flex flex-col gap-4 mt-2">
            {['Overview', 'Lab Environment', 'Cryptography', 'Diagnostics', 'AI Intelligence', 'Auditing', 'Resources'].map(cat => {
              const catPages = filteredPages.filter(p => p.category === cat);
              if (catPages.length === 0) return null;
              return (
                <div key={cat} className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase font-bold text-textSecondary/50 tracking-wider block mb-1">{cat}</span>
                  {catPages.map(page => (
                    <Link
                      key={page.id}
                      to={`/documentation/${page.id}`}
                      className={`text-xs py-1.5 px-2 rounded-md hover:bg-bgTertiary hover:text-textPrimary transition-colors ${
                        docId === page.id ? 'bg-accentColor/10 text-textPrimary font-semibold border-l-2 border-accentColor' : 'text-textSecondary'
                      }`}
                    >
                      {page.title}
                    </Link>
                  ))}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Content detail layout */}
        <main className="flex-1 md:ml-64 p-6 md:p-10 max-w-3xl box-border flex flex-col gap-6">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-[10px] text-textSecondary font-mono uppercase">
            <span>Docs</span>
            <ChevronRight size={10} />
            <span>{docPages.find(p => p.id === docId)?.category}</span>
            <ChevronRight size={10} />
            <span className="text-textPrimary">{docPages.find(p => p.id === docId)?.title}</span>
          </div>

          {/* DOCUMENT PAGES ROUTING DETAILS */}
          {docId === 'getting-started' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">Getting Started</h1>
              <p className="text-textSecondary">
                CipherScope is an advanced network compliance suite designed to audit IPsec configurations, parse IKE negotiations, and classify side-channel traffic timing packets using machine learning models.
              </p>
              
              <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex flex-col gap-3 mt-2">
                <span className="text-xs font-bold text-textPrimary flex items-center gap-2">
                  <Terminal size={14} className="text-accentColor" />
                  <span>Deployment Prerequisites</span>
                </span>
                <p className="text-xs text-textSecondary">
                  Deploying the laboratory environments requires a Linux socket capture framework and the StrongSwan cryptographic suite.
                </p>
              </div>

              {/* Code block with copy */}
              <div className="flex flex-col gap-1.5 mt-2">
                <div className="flex justify-between items-center text-[10px] text-textSecondary font-mono uppercase bg-bgSecondary border border-borderColor px-3 py-1 rounded-t-lg">
                  <span>INSTALL DAEMON LIBRARIES</span>
                  <button 
                    onClick={() => handleCopy('sudo apt-get install strongswan tcpdump python3-pip', 'install')}
                    className="hover:text-textPrimary cursor-pointer flex items-center gap-1"
                  >
                    {copiedText === 'install' ? <Check size={10} /> : <Copy size={10} />}
                    <span>Copy</span>
                  </button>
                </div>
                <pre className="bg-bgPrimary p-4 border border-borderColor rounded-b-lg text-xs font-mono text-emerald-400 overflow-x-auto">
                  {`$ sudo apt-get install strongswan tcpdump python3-pip\n$ pip3 install torch scikit-learn numpy`}
                </pre>
              </div>
            </div>
          )}

          {docId === 'architecture' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">Platform Architecture</h1>
              <p className="text-textSecondary">
                CipherScope maps raw network interfaces, captures trace buffers, and feeds sequence features to neural networks to verify cipher policies and audit threats.
              </p>

              {/* SVG Architecture Diagram */}
              <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col items-center shadow-xl">
                <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider mb-4">VPN Capture & Processing Pipeline</span>
                <svg width="100%" height="160" viewBox="0 0 500 160" className="mx-auto text-textSecondary">
                  <rect x="10" y="50" width="80" height="60" rx="6" fill="#1f2937" stroke="#374151" />
                  <text x="50" y="85" textAnchor="middle" fill="#f3f4f6" fontSize="10" fontWeight="bold">VPN Tunnel</text>
                  
                  <line x1="90" y1="80" x2="135" y2="80" stroke="#6366f1" strokeWidth="2" strokeDasharray="4 4" />
                  
                  <rect x="140" y="50" width="80" height="60" rx="6" fill="#1f2937" stroke="#374151" />
                  <text x="180" y="85" textAnchor="middle" fill="#f3f4f6" fontSize="10" fontWeight="bold">PCAP Capture</text>

                  <line x1="220" y1="80" x2="265" y2="80" stroke="#6366f1" strokeWidth="2" />
                  
                  <rect x="270" y="50" width="90" height="60" rx="6" fill="#1f2937" stroke="#6366f1" />
                  <text x="315" y="85" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="bold">AI Engine</text>

                  <line x1="360" y1="80" x2="405" y2="80" stroke="#6366f1" strokeWidth="2" />
                  
                  <rect x="410" y="50" width="80" height="60" rx="6" fill="#1f2937" stroke="#374151" />
                  <text x="450" y="85" textAnchor="middle" fill="#f3f4f6" fontSize="10" fontWeight="bold">Report</text>
                </svg>
              </div>
            </div>
          )}

          {docId === 'vpn-testbed' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">VPN Testbed Configuration</h1>
              <p className="text-textSecondary">
                Testbeds simulate local VPN tunnels. The configurator wizard generates StrongSwan configurations mapping gateways, internal subnets, ciphers, and anti-replay window properties.
              </p>

              {/* SVG Testbed Diagram */}
              <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col items-center shadow-xl">
                <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider mb-4">VPN Config Workflow</span>
                <svg width="100%" height="100" viewBox="0 0 500 100" className="mx-auto">
                  <circle cx="50" cy="50" r="30" fill="#1f2937" stroke="#6366f1" strokeWidth="1.5" />
                  <text x="50" y="53" textAnchor="middle" fill="#f3f4f6" fontSize="8">Basic</text>
                  
                  <line x1="80" y1="50" x2="130" y2="50" stroke="#374151" strokeWidth="2" />
                  
                  <circle cx="160" cy="50" r="30" fill="#1f2937" stroke="#374151" />
                  <text x="160" y="53" textAnchor="middle" fill="#f3f4f6" fontSize="8">Cipher</text>

                  <line x1="190" y1="50" x2="240" y2="50" stroke="#374151" strokeWidth="2" />

                  <circle cx="270" cy="50" r="30" fill="#1f2937" stroke="#374151" />
                  <text x="270" y="53" textAnchor="middle" fill="#f3f4f6" fontSize="8">Exchange</text>

                  <line x1="300" y1="50" x2="350" y2="50" stroke="#374151" strokeWidth="2" />

                  <circle cx="380" cy="50" r="30" fill="#1f2937" stroke="#374151" />
                  <text x="380" y="53" textAnchor="middle" fill="#f3f4f6" fontSize="8">Review</text>
                </svg>
              </div>

              {/* Code block with copy */}
              <div className="flex flex-col gap-1.5 mt-2">
                <div className="flex justify-between items-center text-[10px] text-textSecondary font-mono uppercase bg-bgSecondary border border-borderColor px-3 py-1 rounded-t-lg">
                  <span>STRONGSWAN TUNNEL CONFIG</span>
                  <button 
                    onClick={() => handleCopy('conn primary-scope\n    authby=secret\n    type=tunnel\n    left=192.168.1.100\n    leftsubnet=192.168.1.0/24', 'strongswan')}
                    className="hover:text-textPrimary cursor-pointer flex items-center gap-1"
                  >
                    {copiedText === 'strongswan' ? <Check size={10} /> : <Copy size={10} />}
                    <span>Copy</span>
                  </button>
                </div>
                <pre className="bg-bgPrimary p-4 border border-borderColor rounded-b-lg text-xs font-mono text-emerald-400 overflow-x-auto">
{`conn primary-scope
    authby=secret
    type=tunnel
    left=192.168.1.100
    leftsubnet=192.168.1.0/24
    right=10.0.0.2
    rightsubnet=10.0.0.0/24
    ike=ikev2-aes256gcm16-sha256-modp19!
    esp=aes256gcm16-sha256!
    keylife=28800s`}
                </pre>
              </div>
            </div>
          )}

          {docId === 'ipsec' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">IPsec Protocol Baselines</h1>
              <p className="text-textSecondary">
                IPsec (Internet Protocol Security) is a protocol suite that secures IP communications by authenticating and encrypting each IP packet in a data stream. We analyze header types (ESP/AH) and encapsulation modes (Tunnel/Transport).
              </p>
            </div>
          )}

          {docId === 'ike' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">IKE Handshake Negotiations</h1>
              <p className="text-textSecondary">
                IKE (Internet Key Exchange) sets up security associations (SAs) between gateways. Our audit checks IKE versions (v1 vs v2) and logs DH Diffie-Hellman cryptographic groups to prevent credential leakage.
              </p>
            </div>
          )}

          {docId === 'esp' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">ESP Header Encapsulation</h1>
              <p className="text-textSecondary">
                ESP (Encapsulating Security Payload) handles payload encryption and integrity. The audit verifies active cipher keys (AES-GCM/CBC) and checks sliding sequence windows to drop replayed packets.
              </p>
            </div>
          )}

          {docId === 'ah' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">AH Authentication Headers</h1>
              <p className="text-textSecondary">
                AH handles payload authentication but does not encrypt the packet. Due to data exposure risks, we recommend upgrading legacy AH policies to ESP.
              </p>
            </div>
          )}

          {docId === 'traffic-analysis' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">Traffic Flow Capture</h1>
              <p className="text-textSecondary">
                Capture trace buffers log real-time network packets. We parse temporal burst delays and sequence frame intervals to extract metadata statistics for the AI engine.
              </p>

              {/* SVG PCAP Capture diagram */}
              <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col items-center shadow-xl">
                <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider mb-4">Packet Capture Flow</span>
                <svg width="100%" height="80" viewBox="0 0 500 80" className="mx-auto">
                  <rect x="20" y="25" width="100" height="30" rx="4" fill="#1f2937" stroke="#374151" />
                  <text x="70" y="43" textAnchor="middle" fill="#f3f4f6" fontSize="8">Raw Socket</text>
                  
                  <line x1="120" y1="40" x2="180" y2="40" stroke="#6366f1" strokeWidth="1.5" />
                  
                  <rect x="190" y="25" width="100" height="30" rx="4" fill="#1f2937" stroke="#374151" />
                  <text x="240" y="43" textAnchor="middle" fill="#f3f4f6" fontSize="8">Jitter / Time Parser</text>

                  <line x1="290" y1="40" x2="350" y2="40" stroke="#6366f1" strokeWidth="1.5" />

                  <rect x="360" y="25" width="110" height="30" rx="4" fill="#1f2937" stroke="#6366f1" />
                  <text x="415" y="43" textAnchor="middle" fill="#a5b4fc" fontSize="8">Features Vector</text>
                </svg>
              </div>
            </div>
          )}

          {docId === 'ai-engine' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">AI Classifier Models</h1>
              <p className="text-textSecondary">
                We extract temporal and packet size histograms, passing them to Convolutional Neural Networks and Bidirectional LSTMs to identify the type of traffic routing inside the VPN tunnel.
              </p>

              {/* SVG AI diagram */}
              <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col items-center shadow-xl">
                <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider mb-4">AI Sequence Classifier Steps</span>
                <svg width="100%" height="80" viewBox="0 0 500 80" className="mx-auto">
                  <rect x="10" y="25" width="90" height="30" rx="4" fill="#1f2937" stroke="#374151" />
                  <text x="55" y="43" textAnchor="middle" fill="#f3f4f6" fontSize="8">Size vector</text>
                  
                  <line x1="100" y1="40" x2="140" y2="40" stroke="#6366f1" strokeWidth="1.5" />
                  
                  <rect x="150" y="25" width="90" height="30" rx="4" fill="#1f2937" stroke="#6366f1" />
                  <text x="195" y="43" textAnchor="middle" fill="#a5b4fc" fontSize="8">ResNet-18 Layers</text>

                  <line x1="240" y1="40" x2="280" y2="40" stroke="#6366f1" strokeWidth="1.5" />

                  <rect x="290" y="25" width="90" height="30" rx="4" fill="#1f2937" stroke="#6366f1" />
                  <text x="335" y="43" textAnchor="middle" fill="#a5b4fc" fontSize="8">Bi-LSTM temporal</text>

                  <line x1="380" y1="40" x2="420" y2="40" stroke="#6366f1" strokeWidth="1.5" />

                  <rect x="430" y="25" width="60" height="30" rx="4" fill="#1f2937" stroke="#374151" />
                  <text x="460" y="43" textAnchor="middle" fill="#f3f4f6" fontSize="8">Output</text>
                </svg>
              </div>
            </div>
          )}

          {docId === 'security-assessment' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">Security Compliance Auditing</h1>
              <p className="text-textSecondary">
                Automated audits parse tunnel parameters, cross-checking key groups and lifetimes against compliance catalogs (NIST SP 800-77, RFC 8221), and grading configurations (A to F).
              </p>

              {/* SVG security assessment */}
              <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col items-center shadow-xl">
                <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider mb-4">Security Auditing Pipeline</span>
                <svg width="100%" height="80" viewBox="0 0 500 80" className="mx-auto">
                  <rect x="20" y="25" width="100" height="30" rx="4" fill="#1f2937" stroke="#374151" />
                  <text x="70" y="43" textAnchor="middle" fill="#f3f4f6" fontSize="8">Tunnel parameters</text>
                  
                  <line x1="120" y1="40" x2="180" y2="40" stroke="#6366f1" strokeWidth="1.5" />
                  
                  <rect x="190" y="25" width="100" height="30" rx="4" fill="#1f2937" stroke="#374151" />
                  <text x="240" y="43" textAnchor="middle" fill="#f3f4f6" fontSize="8">NIST SP 800-77 Rev1</text>

                  <line x1="290" y1="40" x2="350" y2="40" stroke="#6366f1" strokeWidth="1.5" />

                  <rect x="360" y="25" width="110" height="30" rx="4" fill="#1f2937" stroke="#6366f1" />
                  <text x="415" y="43" textAnchor="middle" fill="#a5b4fc" fontSize="8">Security score (87/100)</text>
                </svg>
              </div>
            </div>
          )}

          {docId === 'reports' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">Executive Report Exports</h1>
              <p className="text-textSecondary">
                CipherScope compiles security audits and AI inferences into exportable compliance reports, ready for printing or PDF downloads.
              </p>

              {/* SVG report compilation */}
              <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col items-center shadow-xl">
                <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider mb-4">Report Compilation Workflow</span>
                <svg width="100%" height="80" viewBox="0 0 500 80" className="mx-auto">
                  <rect x="20" y="25" width="100" height="30" rx="4" fill="#1f2937" stroke="#374151" />
                  <text x="70" y="43" textAnchor="middle" fill="#f3f4f6" fontSize="8">Select components</text>
                  
                  <line x1="120" y1="40" x2="180" y2="40" stroke="#6366f1" strokeWidth="1.5" />
                  
                  <rect x="190" y="25" width="100" height="30" rx="4" fill="#1f2937" stroke="#374151" />
                  <text x="240" y="43" textAnchor="middle" fill="#f3f4f6" fontSize="8">Choose Report Type</text>

                  <line x1="290" y1="40" x2="350" y2="40" stroke="#6366f1" strokeWidth="1.5" />

                  <rect x="360" y="25" width="110" height="30" rx="4" fill="#1f2937" stroke="#6366f1" />
                  <text x="415" y="43" textAnchor="middle" fill="#a5b4fc" fontSize="8">Print/PDF Export</text>
                </svg>
              </div>
            </div>
          )}

          {docId === 'datasets' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">Datasets Ingestion Specifications</h1>
              <p className="text-textSecondary">
                PCAP trace databases train the deep models. Uploaded files must match strict formatting rules (e.g. PCAP-NG type, fixed frame parameters).
              </p>
            </div>
          )}

          {docId === 'api' && (
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">REST API Integrations</h1>
              <p className="text-textSecondary">
                Integrate CipherScope audits directly into CI/CD pipelines. We support API authentication tokens and JSON parameters queries.
              </p>

              {/* Code block with copy */}
              <div className="flex flex-col gap-1.5 mt-2">
                <div className="flex justify-between items-center text-[10px] text-textSecondary font-mono uppercase bg-bgSecondary border border-borderColor px-3 py-1 rounded-t-lg">
                  <span>CURL API INGESTION REQUEST</span>
                  <button 
                    onClick={() => handleCopy('curl -X POST https://api.cipherscope.lan/v1/audits \\\n  -H "Authorization: Bearer cs_live_4f8c92a10b"', 'curl')}
                    className="hover:text-textPrimary cursor-pointer flex items-center gap-1"
                  >
                    {copiedText === 'curl' ? <Check size={10} /> : <Copy size={10} />}
                    <span>Copy</span>
                  </button>
                </div>
                <pre className="bg-bgPrimary p-4 border border-borderColor rounded-b-lg text-xs font-mono text-emerald-400 overflow-x-auto">
{`curl -X POST https://api.cipherscope.lan/v1/audits \\
  -H "Authorization: Bearer cs_live_4f8c92a10b" \\
  -d '{"testbed_id": "tb-9f8c", "action": "run_scan"}'`}
                </pre>
              </div>
            </div>
          )}

          {/* Previous/Next Navigation */}
          <div className="border-t border-borderColor pt-6 mt-8 flex justify-between items-center text-xs">
            {prev ? (
              <Link to={`/documentation/${prev.id}`} className="flex items-center gap-1.5 text-textSecondary hover:text-textPrimary transition-colors">
                <ArrowLeft size={13} />
                <span>Prev: {prev.title}</span>
              </Link>
            ) : <div />}

            {next ? (
              <Link to={`/documentation/${next.id}`} className="flex items-center gap-1.5 text-textSecondary hover:text-textPrimary transition-colors ml-auto">
                <span>Next: {next.title}</span>
                <ArrowRight size={13} />
              </Link>
            ) : <div />}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-borderColor bg-bgSecondary py-6 text-center text-xs text-textSecondary">
        CipherScope &copy; 2026 | Built by <strong className="text-accentColor uppercase">new gen</strong> systems team
      </footer>
    </div>
  );
}
