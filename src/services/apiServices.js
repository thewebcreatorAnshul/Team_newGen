/**
 * CIPHERSCOPE DATA LAYER SERVICES ABSTRACTION
 * Mapped for future backend endpoints integration.
 * 
 * Flow:
 * UI -> Frontend State -> API/Service Layer (this file) -> Future Backend API
 */

// ==========================================
// 1. DATA MODELS / INTERFACES DEFINITIONS
// ==========================================

/**
 * @typedef {Object} Project
 * @property {string} id
 * @property {string} name
 * @property {string} desc
 * @property {string} owner
 * @property {string} environment
 * @property {string[]} tags
 * @property {string} ipVersion
 * @property {string} objective
 * @property {string} status - 'Draft' | 'Active' | 'Completed' | 'Archived'
 * @property {string} created
 * @property {number} securityScore
 * @property {number} testbeds
 * @property {number} captures
 * @property {string} packets
 * @property {number} findings
 * @property {number} reports
 * @property {string} aiConfidence
 */

/**
 * @typedef {Object} VPNConfiguration
 * @property {string} mode - 'Tunnel' | 'Transport'
 * @property {string} protocol - 'ESP' | 'AH'
 * @property {string} encryption - 'AES-128' | 'AES-256' | 'AES-GCM' | 'AES-CBC'
 * @property {string} authentication - 'HMAC-SHA256' | 'HMAC-SHA512'
 * @property {string} ikeVersion - 'IKEv1' | 'IKEv2'
 * @property {number} dhGroup - 14 | 19 | 20 | 21
 * @property {boolean} pfs - Perfect Forward Secrecy status
 * @property {number} lifetime - SA lifetime in seconds
 * @property {boolean} replayProtection
 */

/**
 * @typedef {Object} Testbed
 * @property {string} id
 * @property {string} name
 * @property {string} desc
 * @property {string} environment
 * @property {string} ipVersion
 * @property {boolean} isActive
 * @property {VPNConfiguration} config
 */

/**
 * @typedef {Object} Packet
 * @property {number} id
 * @property {string} time
 * @property {string} protocol
 * @property {string} source
 * @property {string} destination
 * @property {string} info
 * @property {number} length
 */

/**
 * @typedef {Object} Capture
 * @property {string} id
 * @property {string} filename
 * @property {string} testbed
 * @property {string} protocol
 * @property {number} packets
 * @property {string} size
 * @property {number} duration
 * @property {string} status - 'Active' | 'Completed' | 'Uploaded'
 * @property {string} created
 * @property {string} aiConfidence
 * @property {string} securityStatus
 */

/**
 * @typedef {Object} SecurityFinding
 * @property {string} id
 * @property {string} severity - 'Critical' | 'High' | 'Medium' | 'Low' | 'Info'
 * @property {string} title
 * @property {string} desc
 * @property {string} affectedConfig
 * @property {string} recommendation
 */

/**
 * @typedef {Object} Threat
 * @property {string} id
 * @property {string} threat
 * @property {string} severity
 * @property {string} likelihood
 * @property {string} impact
 * @property {string} affectedComponent
 * @property {string} mitigation
 * @property {string} status
 */

/**
 * @typedef {Object} Dataset
 * @property {string} id
 * @property {string} name
 * @property {string} version
 * @property {number} samples
 * @property {string[]} protocols
 * @property {string} status - 'Validated' | 'Pending'
 */

/**
 * @typedef {Object} AIModel
 * @property {string} id
 * @property {string} name
 * @property {string} version
 * @property {number} accuracy
 * @property {number} precision
 * @property {number} recall
 * @property {number} f1
 * @property {string} inferenceTime
 * @property {string} status
 */

/**
 * @typedef {Object} Report
 * @property {string} id
 * @property {string} title
 * @property {string} type - 'Executive' | 'Technical'
 * @property {string} project
 * @property {string} date
 * @property {string} status
 */


// ==========================================
// 2. MOCK SERVICES & SERVICE WRAPPERS
// ==========================================

// Projects API Service
export const projectsService = {
  /**
   * Fetch all projects
   * @param {boolean} isDemoMode 
   * @returns {Promise<Project[]>}
   */
  async getProjects(isDemoMode) {
    // TODO: Replace with GET /api/v1/projects endpoint call
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!isDemoMode) {
          resolve([]);
        } else {
          resolve([
            {
              id: 'proj-1',
              name: 'Production Gateway Security Audit',
              desc: 'Active verification audit for corporate primary IPSec gateway.',
              owner: 'Operator Alpha',
              environment: 'Staging Lab',
              tags: ['Compliance', 'IKEv2', 'NIST'],
              ipVersion: 'IPv4',
              objective: 'NIST SP 800-77 Rev 1 baseline cryptographic audit checks.',
              status: 'Active',
              created: '2026-08-25',
              securityScore: 87,
              testbeds: 3,
              captures: 5,
              packets: '32,450',
              findings: 4,
              reports: 2,
              aiConfidence: '97.8%'
            },
            {
              id: 'proj-2',
              name: 'Cloud IPsec Tunnel Benchmark',
              desc: 'Validation and latency benchmark sweep for multi-cloud staging.',
              owner: 'Auditor Beta',
              environment: 'Development Lab',
              tags: ['Benchmark', 'Dual-Stack', 'AES-GCM'],
              ipVersion: 'Dual Stack',
              objective: 'Verify key exchange speed differences across MODP vs ECDH groups.',
              status: 'Completed',
              created: '2026-08-29',
              securityScore: 94,
              testbeds: 1,
              captures: 3,
              packets: '14,200',
              findings: 1,
              reports: 1,
              aiConfidence: '98.5%'
            },
            {
              id: 'proj-3',
              name: 'Legacy Branch VPN Ingestion check',
              desc: 'Determine timing obfuscation efficiency of legacy branches.',
              owner: 'Operator Alpha',
              environment: 'Laboratory 1',
              tags: ['Legacy', 'Transport-Mode'],
              ipVersion: 'IPv4',
              objective: 'Analyze sequence vulnerabilities in Transport modes.',
              status: 'Draft',
              created: '2026-08-30',
              securityScore: 68,
              testbeds: 1,
              captures: 2,
              packets: '4,200',
              findings: 2,
              reports: 0,
              aiConfidence: '94.2%'
            }
          ]);
        }
      }, 300);
    });
  },

  /**
   * Create a project
   * @param {Omit<Project, 'id' | 'created' | 'status'>} form 
   * @returns {Promise<Project>}
   */
  async createProject(form) {
    // TODO: Replace with POST /api/v1/projects endpoint call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          ...form,
          id: `proj-${Math.random().toString(16).substring(2, 5)}`,
          created: new Date().toISOString().split('T')[0],
          status: 'Draft',
          securityScore: 100,
          testbeds: 0,
          captures: 0,
          packets: '0',
          findings: 0,
          reports: 0,
          aiConfidence: '0%'
        });
      }, 300);
    });
  }
};

// Testbeds API Service
export const testbedsService = {
  /**
   * Fetch all testbeds
   * @param {boolean} isDemoMode 
   * @returns {Promise<Testbed[]>}
   */
  async getTestbeds(isDemoMode) {
    // TODO: Replace with GET /api/v1/testbeds endpoint call
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!isDemoMode) {
          resolve([]);
        } else {
          resolve([
            {
              id: 'tb-1',
              name: 'Corporate Main Gateway',
              desc: 'Primary simulation hub auditing main traffic ingress routes.',
              environment: 'Staging Lab',
              ipVersion: 'IPv4',
              isActive: true,
              config: {
                mode: 'Tunnel',
                protocol: 'ESP',
                encryption: 'AES-256-GCM',
                authentication: 'HMAC-SHA256',
                ikeVersion: 'IKEv2',
                dhGroup: 19,
                pfs: true,
                lifetime: 28800,
                replayProtection: true
              }
            },
            {
              id: 'tb-2',
              name: 'Cloud Multi-Tunnel',
              desc: 'Simulate high availability dual-stack routing nodes.',
              environment: 'Corporate Lab',
              ipVersion: 'Dual Stack',
              isActive: false,
              config: {
                mode: 'Tunnel',
                protocol: 'ESP',
                encryption: 'AES-128-CBC',
                authentication: 'HMAC-SHA512',
                ikeVersion: 'IKEv2',
                dhGroup: 14,
                pfs: true,
                lifetime: 14400,
                replayProtection: true
              }
            }
          ]);
        }
      }, 300);
    });
  }
};

// Captures API Service
export const capturesService = {
  /**
   * Fetch PCAP trace captures
   * @param {boolean} isDemoMode 
   * @returns {Promise<Capture[]>}
   */
  async getCaptures(isDemoMode) {
    // TODO: Replace with GET /api/v1/captures endpoint call
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!isDemoMode) {
          resolve([]);
        } else {
          resolve([
            {
              id: 'CAP-10294',
              filename: 'gateway_ingress_voip.pcap',
              testbed: 'Corporate Main Gateway',
              protocol: 'ESP',
              packets: 48291,
              size: '14.2 MB',
              duration: 120,
              status: 'Completed',
              created: '2026-08-29',
              aiConfidence: '97.8%',
              securityStatus: 'A- Grade'
            },
            {
              id: 'CAP-10295',
              filename: 'branch_transport_icmp.pcap',
              testbed: 'Cloud Multi-Tunnel',
              protocol: 'ESP',
              packets: 12400,
              size: '4.8 MB',
              duration: 60,
              status: 'Completed',
              created: '2026-08-30',
              aiConfidence: '98.5%',
              securityStatus: 'Secure'
            }
          ]);
        }
      }, 300);
    });
  }
};

// Security findings API Service
export const securityService = {
  /**
   * Fetch compliance vulnerability logs
   * @returns {Promise<SecurityFinding[]>}
   */
  async getSecurityFindings() {
    // TODO: Replace with GET /api/v1/security/findings endpoint call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 'WEAK_DH_GROUP',
            severity: 'Critical',
            title: 'Outdated Diffie-Hellman Exchange',
            desc: 'The SA negotiation utilizes MODP Group 2 (1024-bit prime group), which is highly vulnerable to integer factorization attacks.',
            affectedConfig: 'IKE SA Negotiation DH Group',
            recommendation: 'Transition policies to ECDH Group 19 (256-bit Random ECP) or DH Group 14 minimum.'
          },
          {
            id: 'PFS_DISABLED',
            severity: 'High',
            title: 'Perfect Forward Secrecy Deactivated',
            desc: 'Session keys are directly derived from the master key without ephemeral DH refreshes. A breach of the master key exposes past captured traffic payloads.',
            affectedConfig: 'ESP SA Configuration PFS',
            recommendation: 'Enable PFS in IPSec config. set esp=aes256-sha256-modp19! forcing fresh key exchanges.'
          }
        ]);
      }, 300);
    });
  }
};

// Threat Matrix API Service
export const threatsService = {
  /**
   * Fetch Threat catalog
   * @returns {Promise<Threat[]>}
   */
  async getThreats() {
    // TODO: Replace with GET /api/v1/threats endpoint call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 'THREAT-1',
            threat: 'Weak Key Exchange Downgrade',
            severity: 'High',
            likelihood: 'Medium',
            impact: 'High',
            affectedComponent: 'IKE Handshake Daemon',
            mitigation: 'Restrict supported IKE daemon configuration proposals.',
            status: 'Mitigated'
          },
          {
            id: 'THREAT-2',
            threat: 'Metadata Delays Exposure',
            severity: 'Medium',
            likelihood: 'High',
            impact: 'Low',
            affectedComponent: 'ESP Layer Encapsulation',
            mitigation: 'Implement packet size padding (RFC 4303) and jitter insertion.',
            status: 'Monitoring'
          }
        ]);
      }, 300);
    });
  }
};

// AI Models API Service
export const modelsService = {
  /**
   * Fetch Neural network models performance indices
   * @returns {Promise<AIModel[]>}
   */
  async getModels() {
    // TODO: Replace with GET /api/v1/models endpoint call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 'model-1',
            name: 'IPsec Protocol Classifier',
            version: 'v1.4.2',
            accuracy: 99.4,
            precision: 99.1,
            recall: 99.3,
            f1: 99.2,
            inferenceTime: '12ms',
            status: 'Deployed'
          },
          {
            id: 'model-2',
            name: 'Traffic Classification Model',
            version: 'v2.1.0',
            accuracy: 97.8,
            precision: 97.4,
            recall: 98.1,
            f1: 97.7,
            inferenceTime: '24ms',
            status: 'Deployed'
          }
        ]);
      }, 300);
    });
  }
};
