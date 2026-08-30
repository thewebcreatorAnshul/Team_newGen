/**
 * CIPHERSCOPE DATA STORE MODEL
 * Relational tables with timestamps and ownership fields.
 */

class Database {
  constructor() {
    this.organizations = [
      { id: 'org-1', name: 'NEW GEN SECURITY SYSTEMS', status: 'Active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];

    this.users = [
      { id: 'usr-1', email: 'admin@example.com', name: 'System Admin', role: 'System Admin', orgId: 'org-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'usr-2', email: 'analyst@example.com', name: 'Senior Analyst', role: 'Analyst', orgId: 'org-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'usr-3', email: 'researcher@example.com', name: 'AI Researcher', role: 'Researcher', orgId: 'org-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'usr-4', email: 'auditor@example.com', name: 'Compliance Auditor', role: 'Security Auditor', orgId: 'org-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'usr-5', email: 'member@example.com', name: 'Team Member', role: 'Member', orgId: 'org-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];

    this.projects = [
      { 
        id: 'proj-1', 
        name: 'Production Gateway Security Audit', 
        desc: 'Active verification audit for corporate primary IPSec gateway.', 
        owner: 'usr-2', 
        orgId: 'org-1', 
        status: 'Active', 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString() 
      },
      { 
        id: 'proj-2', 
        name: 'Cloud IPsec Tunnel Benchmark', 
        desc: 'Validation and latency benchmark sweep for multi-cloud staging.', 
        owner: 'usr-2', 
        orgId: 'org-1', 
        status: 'Completed', 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString() 
      },
      { 
        id: 'proj-3', 
        name: 'Legacy Branch VPN Ingestion check', 
        desc: 'Determine timing obfuscation efficiency of legacy branches.', 
        owner: 'usr-2', 
        orgId: 'org-1', 
        status: 'Draft', 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString() 
      }
    ];

    this.testbeds = [
      {
        id: 'tb-1',
        projectId: 'proj-1',
        orgId: 'org-1',
        name: 'Corporate Main Gateway',
        desc: 'Primary simulation hub auditing main traffic ingress routes.',
        environment: 'Staging Lab',
        ipVersion: 'IPv4',
        isActive: true,
        config: { mode: 'Tunnel', protocol: 'ESP', encryption: 'AES-256-GCM', authentication: 'AEAD', ikeVersion: 'IKEv2', dhGroup: 19, pfs: true, lifetime: 28800, replayProtection: true },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'tb-2',
        projectId: 'proj-1',
        orgId: 'org-1',
        name: 'Staging Gateway',
        desc: 'Staging node configurations test interfaces.',
        environment: 'Staging Lab',
        ipVersion: 'IPv4',
        isActive: false,
        config: { mode: 'Tunnel', protocol: 'ESP', encryption: 'AES-256-GCM', authentication: 'AEAD', ikeVersion: 'IKEv2', dhGroup: 19, pfs: true, lifetime: 28800, replayProtection: true },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'tb-3',
        projectId: 'proj-2',
        orgId: 'org-1',
        name: 'Cloud Multi-Tunnel',
        desc: 'Simulate high availability dual-stack routing nodes.',
        environment: 'Corporate Lab',
        ipVersion: 'Dual Stack',
        isActive: false,
        config: { mode: 'Tunnel', protocol: 'ESP', encryption: 'AES-128-CBC', authentication: 'HMAC-SHA512', ikeVersion: 'IKEv2', dhGroup: 14, pfs: true, lifetime: 14400, replayProtection: true },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'tb-4',
        projectId: 'proj-3',
        orgId: 'org-1',
        name: 'Legacy Branch Node',
        desc: 'Simulate legacy link compatibility audits.',
        environment: 'Laboratory 1',
        ipVersion: 'IPv4',
        isActive: false,
        config: { mode: 'Transport', protocol: 'ESP', encryption: 'AES-CBC', authentication: 'HMAC-SHA256', ikeVersion: 'IKEv1', dhGroup: 2, pfs: false, lifetime: 86400, replayProtection: false },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    this.captures = [
      { id: 'cap-1', projectId: 'proj-1', orgId: 'org-1', testbedId: 'tb-1', filename: 'gateway_ingress_voip.pcap', packets: 48291, size: '14.2 MB', duration: 120, status: 'Completed', createdBy: 'usr-2', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'cap-2', projectId: 'proj-2', orgId: 'org-1', testbedId: 'tb-3', filename: 'cloud_gcm_aes256.pcap', packets: 12400, size: '4.8 MB', duration: 60, status: 'Completed', createdBy: 'usr-2', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'cap-3', projectId: 'proj-3', orgId: 'org-1', testbedId: 'tb-4', filename: 'branch_transport_icmp.pcap', packets: 4200, size: '1.2 MB', duration: 30, status: 'Completed', createdBy: 'usr-2', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];

    this.findings = [
      { id: 'find-1', projectId: 'proj-3', orgId: 'org-1', testbedId: 'tb-4', severity: 'Critical', title: 'Legacy Diffie-Hellman Group Key Exchange', desc: 'The configuration specifies DH Group 2. Standard cryptography guidelines consider groups below 14 (2048-bit) insecure.', affectedConfig: 'IKE DH Group: 2', recommendation: 'Configure DH groups to Group 19 (ECDH 256) or Group 14 minimum.', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'find-2', projectId: 'proj-3', orgId: 'org-1', testbedId: 'tb-4', severity: 'High', title: 'Perfect Forward Secrecy Deactivated', desc: 'Keys are derived directly from the master tunnel key without running fresh ephemeral DH calculations.', affectedConfig: 'ESP SA Perfect Forward Secrecy', recommendation: 'Enable PFS in ESP security definitions to enforce key isolation.', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];

    this.threats = [
      { id: 'thr-1', name: 'Weak Key Exchange Downgrade', severity: 'High', likelihood: 'Medium', impact: 'High', affectedComponent: 'IKE Handshake Daemon', status: 'Mitigated', orgId: 'org-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 'thr-2', name: 'Metadata Delays Exposure', severity: 'Medium', likelihood: 'High', impact: 'Low', affectedComponent: 'ESP Layer Encapsulation', status: 'Monitoring', orgId: 'org-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];

    this.reports = [
      { 
        id: 'rep-1', 
        projectId: 'proj-1', 
        orgId: 'org-1', 
        title: 'Gateway Cryptographic Audit Report', 
        type: 'Technical', 
        project: 'Production Gateway Security Audit', 
        testbed: 'Corporate Main Gateway', 
        capture: 'gateway_ingress_voip.pcap', 
        riskScore: 87, 
        riskLevel: 'Medium', 
        status: 'Completed', 
        version: 1, 
        createdBy: 'usr-2', 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString() 
      }
    ];

    this.datasets = [
      { id: 'dat-1', name: 'IPSec Tunnel Timing trace library', version: 'v1.4', samples: 154200, protocols: ['ESP', 'IKEv2'], status: 'Validated', orgId: 'org-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];

    this.models = [
      { id: 'mod-1', name: 'Traffic Sequence CNN classifier', version: 'v2.1', accuracy: 97.8, precision: 97.4, recall: 98.1, f1: 97.7, status: 'Deployed', orgId: 'org-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];

    this.jobs = [
      { id: 'job-1', name: 'PCAP Flow parsing task', status: 'Completed', progress: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];

    this.auditLogs = [
      { id: 'log-1', timestamp: new Date().toISOString(), userId: 'usr-1', action: 'USER_LOGIN', resource: 'Auth', resourceId: 'usr-1', result: 'Success', orgId: 'org-1' }
    ];

    this.notifications = [
      { id: 'not-1', text: 'AI Model output finished for Tunnel 1', time: '2m ago', read: false }
    ];
  }
}

export const dataStore = new Database();
