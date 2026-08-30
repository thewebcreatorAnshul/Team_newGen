import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Shield, BookOpen, Terminal, Code, Settings, Search, 
  ChevronRight, ArrowLeft, ArrowRight, Copy, Check, Server, Network, Cpu, ShieldAlert, FileText, ChevronDown 
} from 'lucide-react';

export default function Documentation() {
  const { docId = 'getting-started' } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedText, setCopiedText] = useState('');
  const [expandedEndpoints, setExpandedEndpoints] = useState({});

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
    { id: 'api', title: 'REST API Explorer', category: 'Resources' }
  ];

  // REST API Swagger spec endpoints list
  const apiEndpoints = [
    {
      id: 'ep-1',
      category: 'Projects',
      method: 'POST',
      path: '/api/v1/projects',
      desc: 'Initializes a new VPN compliance audit research workspace.',
      params: [
        { name: 'name', type: 'string', req: true, desc: 'Unique label for the project.' },
        { name: 'objective', type: 'string', req: false, desc: 'Audit goals parameter.' }
      ],
      reqExample: '{\n  "name": "Production Gate Audit",\n  "objective": "NIST Compliance Verification"\n}',
      resExample: '{\n  "id": "proj-9f8c",\n  "name": "Production Gate Audit",\n  "status": "Draft",\n  "created": "2026-08-30"\n}',
      statusCodes: ['201 Created', '400 Bad Request', '401 Unauthorized']
    },
    {
      id: 'ep-2',
      category: 'Testbeds',
      method: 'GET',
      path: '/api/v1/testbeds',
      desc: 'Retrieves a list of active simulated VPN testbed profiles.',
      params: [],
      reqExample: 'GET /api/v1/testbeds HTTP/1.1\nHost: api.cipherscope.lan',
      resExample: '[\n  {\n    "id": "tb-1",\n    "name": "Gate-1 tunnel",\n    "ike_version": "IKEv2",\n    "encryption": "AES-256-GCM"\n  }\n]',
      statusCodes: ['200 OK', '401 Unauthorized']
    },
    {
      id: 'ep-3',
      category: 'Captures',
      method: 'POST',
      path: '/api/v1/captures/upload',
      desc: 'Uploads a PCAP trace binary payload to the diagnostic buffer.',
      params: [
        { name: 'file', type: 'binary', req: true, desc: 'PCAP raw frames capture file.' }
      ],
      reqExample: 'multipart/form-data; boundary=boundary\n\n--boundary\nContent-Disposition: form-data; name="file"; filename="trace.pcap"',
      resExample: '{\n  "capture_id": "cap-3c9f",\n  "filename": "trace.pcap",\n  "packets": 12402,\n  "status": "Uploaded"\n}',
      statusCodes: ['201 Created', '415 Unsupported Media Type']
    },
    {
      id: 'ep-4',
      category: 'Analysis',
      method: 'POST',
      path: '/api/v1/analysis',
      desc: 'Triggers the neural sequence traffic classification engine to scan timing vectors.',
      params: [
        { name: 'capture_id', type: 'string', req: true, desc: 'Target capture trace ID.' }
      ],
      reqExample: '{\n  "capture_id": "cap-3c9f"\n}',
      resExample: '{\n  "status": "completed",\n  "protocol": "ESP",\n  "ike_version": "IKEv2",\n  "confidence": 0.978,\n  "predictions": {\n    "VoIP": 0.45,\n    "Video": 0.28,\n    "Web": 0.15\n  }\n}',
      statusCodes: ['200 OK', '404 Ingestion Capture Not Found']
    },
    {
      id: 'ep-5',
      category: 'Security',
      method: 'GET',
      path: '/api/v1/security/findings',
      desc: 'Retrieves vulnerability findings parsed by compliance engine.',
      params: [],
      reqExample: 'GET /api/v1/security/findings HTTP/1.1',
      resExample: '[\n  {\n    "id": "SEC-WEAK-DH",\n    "severity": "Medium",\n    "title": "Legacy MODP Diffie-Hellman Group",\n    "mitigation": "Upgrade to ECDH Group 19/20."\n  }\n]',
      statusCodes: ['200 OK', '401 Unauthorized']
    },
    {
      id: 'ep-6',
      category: 'Reports',
      method: 'POST',
      path: '/api/v1/reports/generate',
      desc: 'Compiles audit metrics to exportable report formats.',
      params: [
        { name: 'project_id', type: 'string', req: true, desc: 'Target project database reference.' }
      ],
      reqExample: '{\n  "project_id": "proj-1"\n}',
      resExample: '{\n  "report_id": "rep-4f8c",\n  "status": "Compiled",\n  "download_url": "https://api.cipherscope.lan/reports/download/rep-4f8c.pdf"\n}',
      statusCodes: ['201 Created', '400 Bad Request']
    },
    {
      id: 'ep-7',
      category: 'Datasets',
      method: 'GET',
      path: '/api/v1/datasets',
      desc: 'Retrieves metadata indices of ingestion neural datasets.',
      params: [],
      reqExample: 'GET /api/v1/datasets HTTP/1.1',
      resExample: '[\n  {\n    "id": "dataset-1",\n    "name": "IPSec Timing Profile Dataset",\n    "samples": 8490212\n  }\n]',
      statusCodes: ['200 OK']
    },
    {
      id: 'ep-8',
      category: 'Models',
      method: 'POST',
      path: '/api/v1/models/retrain',
      desc: 'Launches local optimization sweep loops for classifier training.',
      params: [
        { name: 'model_id', type: 'string', req: true, desc: 'Target model architecture reference.' }
      ],
      reqExample: '{\n  "model_id": "classifier-lstm"\n}',
      resExample: '{\n  "job_id": "job-89f2",\n  "status": "Queued",\n  "eta_seconds": 120\n}',
      statusCodes: ['202 Accepted', '401 Unauthorized']
    }
  ];

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedText(key);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const toggleEndpoint = (id) => {
    setExpandedEndpoints(prev => ({ ...prev, [id]: !prev[id] }));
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
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in text-xs">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">Platform Architecture</h1>
              <p className="text-textSecondary text-xs">
                CipherScope uses a strict decoupled multi-tier architecture designed to isolate client-side views from live and simulated backend systems.
              </p>

              {/* Comprehensive Tier Layout */}
              <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex flex-col gap-4 shadow-xl">
                <span className="text-[10px] text-textSecondary uppercase font-bold tracking-wider">Multi-Tier Architecture Diagram</span>
                <svg width="100%" height="260" viewBox="0 0 600 260" className="mx-auto text-textSecondary">
                  {/* Client Tier */}
                  <rect x="10" y="10" width="160" height="240" rx="8" fill="#1f2937" stroke="#6366f1" strokeWidth="1.5" />
                  <text x="90" y="30" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="bold">CLIENT TIER (React SPA)</text>
                  
                  <rect x="25" y="55" width="130" height="35" rx="4" fill="#111827" stroke="#374151" />
                  <text x="90" y="75" textAnchor="middle" fill="#9ca3af" fontSize="9">Dashboard UI Pages</text>

                  <rect x="25" y="105" width="130" height="35" rx="4" fill="#111827" stroke="#374151" />
                  <text x="90" y="125" textAnchor="middle" fill="#9ca3af" fontSize="9">Local State & Context</text>

                  <rect x="25" y="155" width="130" height="35" rx="4" fill="#312e81" stroke="#4f46e5" />
                  <text x="90" y="175" textAnchor="middle" fill="#c7d2fe" fontSize="9" fontWeight="bold">apiServices.js Client</text>
                  
                  <rect x="25" y="205" width="130" height="35" rx="4" fill="#111827" stroke="#374151" />
                  <text x="90" y="225" textAnchor="middle" fill="#9ca3af" fontSize="9">Demo Mode Seed Store</text>

                  {/* Flow Arrow Client to Server */}
                  <line x1="170" y1="130" x2="215" y2="130" stroke="#818cf8" strokeWidth="2" markerEnd="url(#arrow)" />

                  {/* Server Tier */}
                  <rect x="220" y="10" width="180" height="240" rx="8" fill="#1f2937" stroke="#10b981" strokeWidth="1.5" />
                  <text x="310" y="30" textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="bold">SERVER TIER (Node/Express)</text>

                  <rect x="235" y="55" width="150" height="35" rx="4" fill="#111827" stroke="#374151" />
                  <text x="310" y="75" textAnchor="middle" fill="#9ca3af" fontSize="9">API Router (/api/v1)</text>

                  <rect x="235" y="105" width="150" height="35" rx="4" fill="#111827" stroke="#374151" />
                  <text x="310" y="125" textAnchor="middle" fill="#9ca3af" fontSize="8">Authentication Middleware</text>

                  <rect x="235" y="155" width="150" height="35" rx="4" fill="#064e3b" stroke="#059669" />
                  <text x="310" y="175" textAnchor="middle" fill="#a7f3d0" fontSize="9" fontWeight="bold">Service Layer Logic</text>

                  <rect x="235" y="205" width="150" height="35" rx="4" fill="#111827" stroke="#374151" />
                  <text x="310" y="225" textAnchor="middle" fill="#9ca3af" fontSize="9">Repository Adapters</text>

                  {/* Flow Arrow Server to Database */}
                  <line x1="400" y1="130" x2="445" y2="130" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrow)" />

                  {/* Database / Job Tier */}
                  <rect x="450" y="10" width="140" height="240" rx="8" fill="#1f2937" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="520" y="30" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="bold">STORAGE & JOBS</text>

                  <rect x="460" y="55" width="120" height="40" rx="4" fill="#451a03" stroke="#b45309" />
                  <text x="520" y="75" textAnchor="middle" fill="#fde68a" fontSize="8" fontWeight="bold">Relational Store</text>
                  <text x="520" y="85" textAnchor="middle" fill="#fde68a" fontSize="7">(database.js)</text>

                  <rect x="460" y="115" width="120" height="40" rx="4" fill="#111827" stroke="#374151" />
                  <text x="520" y="135" textAnchor="middle" fill="#9ca3af" fontSize="8">PCAP Storage</text>

                  <rect x="460" y="175" width="120" height="45" rx="4" fill="#111827" stroke="#374151" />
                  <text x="520" y="195" textAnchor="middle" fill="#9ca3af" fontSize="8">Background Workers</text>
                  <text x="520" y="205" textAnchor="middle" fill="#9ca3af" fontSize="7">(Job queue)</text>

                  {/* Arrow definition */}
                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#818cf8" />
                    </marker>
                  </defs>
                </svg>
              </div>

              <div className="flex flex-col gap-3 font-mono text-[10px]">
                <h3 className="font-bold text-xs text-textPrimary uppercase">Data Pipeline Operations</h3>
                <ol className="list-decimal pl-5 flex flex-col gap-2">
                  <li><strong>Client Queries:</strong> React views load indices by querying the unified `apiServices.js` wrapper.</li>
                  <li><strong>Environment Separation:</strong> If `isDemoMode` is enabled, the client routes to internal seeded models immediately without network roundtrips.</li>
                  <li><strong>Controller Dispatch:</strong> Live requests pass auth headers (`x-user-id`, `x-org-id`) to the API middleware to enforce strict RBAC checks before executing repositories.</li>
                  <li><strong>Relational DB Storage:</strong> All structures are updated inside relational modules with project isolation.</li>
                </ol>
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
            <div className="flex flex-col gap-4 leading-relaxed animate-fade-in w-full">
              <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary">REST API Ingestion Explorer</h1>
              <p className="text-sm text-textSecondary">
                Integrate CipherScope audits directly into CI/CD pipelines. This interactive API explorer maps available platform schemas.
              </p>

              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 text-[10px] text-textSecondary leading-relaxed my-2 font-mono uppercase">
                DEMO MODE: ALL ENDPOINTS REPRESENT SIMULATED PLATFORM SPECIFICATIONS
              </div>

              {/* Accordion selector list */}
              <div className="flex flex-col gap-3.5 mt-2">
                {apiEndpoints.map(ep => {
                  const isExpanded = !!expandedEndpoints[ep.id];
                  const isPost = ep.method === 'POST';
                  const isDelete = ep.method === 'DELETE';
                  const methodColor = isPost ? 'bg-blue-500/15 text-blue-400 border-blue-500/30' : isDelete ? 'bg-red-500/15 text-red-400 border-red-500/30' : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
                  
                  return (
                    <div key={ep.id} className="bg-bgSecondary border border-borderColor rounded-xl overflow-hidden">
                      {/* Accordion header button */}
                      <button
                        onClick={() => toggleEndpoint(ep.id)}
                        className="w-full p-4 flex justify-between items-center bg-bgTertiary/30 hover:bg-bgTertiary/50 transition-colors border-none text-left cursor-pointer font-mono text-xs text-textPrimary"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${methodColor}`}>
                            {ep.method}
                          </span>
                          <span className="font-semibold">{ep.path}</span>
                        </div>
                        <div className="flex items-center gap-2 text-textSecondary">
                          <span className="text-[10px] uppercase font-sans font-bold">{ep.category}</span>
                          <ChevronDown size={14} className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                        </div>
                      </button>

                      {/* Accordion body panels */}
                      {isExpanded && (
                        <div className="p-4 border-t border-borderColor flex flex-col gap-4 text-xs font-sans">
                          <div>
                            <span className="text-[10px] font-bold text-textSecondary uppercase block mb-1">Description</span>
                            <p className="text-textSecondary leading-relaxed">{ep.desc}</p>
                          </div>

                          {/* Parameters table */}
                          {ep.params.length > 0 && (
                            <div>
                              <span className="text-[10px] font-bold text-textSecondary uppercase block mb-2">Request Parameters</span>
                              <div className="overflow-x-auto rounded-lg border border-borderColor bg-bgPrimary/30">
                                <table className="w-full border-collapse text-left text-[11px]">
                                  <thead>
                                    <tr className="bg-bgTertiary border-b border-borderColor text-textSecondary">
                                      <th className="py-2 px-3">Field</th>
                                      <th className="py-2 px-3">Type</th>
                                      <th className="py-2 px-3">Required</th>
                                      <th className="py-2 px-3">Description</th>
                                    </tr>
                                  </thead>
                                  <tbody className="text-textPrimary font-mono">
                                    {ep.params.map((p, idx) => (
                                      <tr key={idx} className="border-b border-borderColor/40 last:border-none">
                                        <td className="py-2 px-3 font-semibold text-accentColor">{p.name}</td>
                                        <td className="py-2 px-3">{p.type}</td>
                                        <td className="py-2 px-3 font-sans text-[10px]">{p.req ? 'Yes' : 'No'}</td>
                                        <td className="py-2 px-3 font-sans text-textSecondary">{p.desc}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}

                          {/* Request example codeblock */}
                          <div className="flex flex-col gap-1">
                            <div className="flex justify-between items-center text-[9px] text-textSecondary font-mono uppercase bg-bgPrimary border border-borderColor px-3 py-1 rounded-t-lg">
                              <span>REQUEST EXAMPLE</span>
                              <button 
                                onClick={() => handleCopy(ep.reqExample, `${ep.id}-req`)}
                                className="hover:text-textPrimary cursor-pointer flex items-center gap-1 bg-transparent border-none text-textSecondary text-[9px]"
                              >
                                {copiedText === `${ep.id}-req` ? <Check size={9} /> : <Copy size={9} />}
                                <span>Copy</span>
                              </button>
                            </div>
                            <pre className="bg-bgPrimary/70 p-3 border border-borderColor border-t-none rounded-b-lg text-[10px] font-mono text-emerald-400 overflow-x-auto leading-normal">
                              {ep.reqExample}
                            </pre>
                          </div>

                          {/* Response example codeblock */}
                          <div className="flex flex-col gap-1">
                            <div className="flex justify-between items-center text-[9px] text-textSecondary font-mono uppercase bg-bgPrimary border border-borderColor px-3 py-1 rounded-t-lg">
                              <span>RESPONSE EXAMPLE</span>
                              <button 
                                onClick={() => handleCopy(ep.resExample, `${ep.id}-res`)}
                                className="hover:text-textPrimary cursor-pointer flex items-center gap-1 bg-transparent border-none text-textSecondary text-[9px]"
                              >
                                {copiedText === `${ep.id}-res` ? <Check size={9} /> : <Copy size={9} />}
                                <span>Copy</span>
                              </button>
                            </div>
                            <pre className="bg-bgPrimary/70 p-3 border border-borderColor border-t-none rounded-b-lg text-[10px] font-mono text-sky-400 overflow-x-auto leading-normal">
                              {ep.resExample}
                            </pre>
                          </div>

                          {/* Status Codes */}
                          <div>
                            <span className="text-[10px] font-bold text-textSecondary uppercase block mb-1">Status Codes</span>
                            <div className="flex gap-2 flex-wrap">
                              {ep.statusCodes.map((code, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-bgTertiary border border-borderColor rounded text-[10px] text-textSecondary font-mono">
                                  {code}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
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
