/**
 * CIPHERSCOPE DATA LAYER SERVICES ABSTRACTION
 * UI -> Frontend State -> API/Service Layer (this file) -> Express Backend API (Live Mode)
 */

const API_BASE = import.meta.env.VITE_API_URL || '';

// Helper to make fetch calls to backend
const apiFetch = async (path, options = {}) => {
  const userId = localStorage.getItem('cs_user_id') || 'usr-2';
  const orgId = localStorage.getItem('cs_org_id') || 'org-1';
  
  const headers = {
    'Content-Type': 'application/json',
    'x-user-id': userId,
    'x-org-id': orgId,
    ...(options.headers || {})
  };

  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;
  const response = await fetch(url, { ...options, headers });
  const json = await response.json().catch(() => ({}));
  
  if (!response.ok || json.success === false) {
    const errMessage = json.error ? json.error.message : `HTTP error: ${response.status}`;
    throw new Error(errMessage);
  }
  
  return json.data !== undefined ? json.data : json;
};

// ==========================================
// 1. PROJECTS SERVICE
// ==========================================
export const projectsService = {
  async getProjects(isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch('/api/v1/projects');
      } catch (err) {
        console.warn('Backend Projects API offline, falling back to mocks:', err.message);
      }
    }
    return [
      {
        id: 'proj-1',
        name: 'Production Gateway Security Audit',
        desc: 'Active verification audit for corporate primary IPSec gateway.',
        owner: 'usr-2',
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
        owner: 'usr-2',
        environment: 'Corporate Lab',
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
        owner: 'usr-2',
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
    ];
  },

  async createProject(form, isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch('/api/v1/projects', {
          method: 'POST',
          body: JSON.stringify(form)
        });
      } catch (err) {
        console.warn('Backend Projects API offline, falling back to mocks:', err.message);
      }
    }
    return {
      ...form,
      id: `proj-${Math.floor(Math.random() * 900) + 100}`,
      created: new Date().toISOString().split('T')[0],
      status: 'Draft',
      securityScore: 100,
      testbeds: 0,
      captures: 0,
      packets: '0',
      findings: 0,
      reports: 0,
      aiConfidence: '0%'
    };
  }
};

// ==========================================
// 2. TESTBEDS SERVICE
// ==========================================
export const testbedsService = {
  async getTestbeds(isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch('/api/v1/testbeds');
      } catch (err) {
        console.warn('Backend Testbeds API offline, falling back to mocks:', err.message);
      }
    }
    return [
      {
        id: 'tb-1',
        projectId: 'proj-1',
        name: 'Corporate Main Gateway',
        desc: 'Primary simulation hub auditing main traffic ingress routes.',
        environment: 'Staging Lab',
        ipVersion: 'IPv4',
        isActive: true,
        config: { mode: 'Tunnel', protocol: 'ESP', encryption: 'AES-256-GCM', authentication: 'AEAD', ikeVersion: 'IKEv2', dhGroup: 19, pfs: true, lifetime: 28800, replayProtection: true }
      },
      {
        id: 'tb-2',
        projectId: 'proj-1',
        name: 'Staging Gateway',
        desc: 'Staging node configurations test interfaces.',
        environment: 'Staging Lab',
        ipVersion: 'IPv4',
        isActive: false,
        config: { mode: 'Tunnel', protocol: 'ESP', encryption: 'AES-256-GCM', authentication: 'AEAD', ikeVersion: 'IKEv2', dhGroup: 19, pfs: true, lifetime: 28800, replayProtection: true }
      },
      {
        id: 'tb-3',
        projectId: 'proj-2',
        name: 'Cloud Multi-Tunnel',
        desc: 'Simulate high availability dual-stack routing nodes.',
        environment: 'Corporate Lab',
        ipVersion: 'Dual Stack',
        isActive: false,
        config: { mode: 'Tunnel', protocol: 'ESP', encryption: 'AES-128-CBC', authentication: 'HMAC-SHA512', ikeVersion: 'IKEv2', dhGroup: 14, pfs: true, lifetime: 14400, replayProtection: true }
      },
      {
        id: 'tb-4',
        projectId: 'proj-3',
        name: 'Legacy Branch Node',
        desc: 'Simulate legacy link compatibility audits.',
        environment: 'Laboratory 1',
        ipVersion: 'IPv4',
        isActive: false,
        config: { mode: 'Transport', protocol: 'ESP', encryption: 'AES-CBC', authentication: 'HMAC-SHA256', ikeVersion: 'IKEv1', dhGroup: 2, pfs: false, lifetime: 86400, replayProtection: false }
      }
    ];
  },

  async startTestbed(id, isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch(`/api/v1/testbeds/${id}/start`, { method: 'POST' });
      } catch (err) {
        console.warn('Backend Testbeds start API offline:', err.message);
      }
    }
    return { success: true };
  },

  async stopTestbed(id, isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch(`/api/v1/testbeds/${id}/stop`, { method: 'POST' });
      } catch (err) {
        console.warn('Backend Testbeds stop API offline:', err.message);
      }
    }
    return { success: true };
  }
};

// ==========================================
// 3. CAPTURES SERVICE
// ==========================================
export const capturesService = {
  async getCaptures(isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch('/api/v1/captures');
      } catch (err) {
        console.warn('Backend Captures API offline, falling back to mocks:', err.message);
      }
    }
    return [
      { id: 'cap-1', projectId: 'proj-1', testbedId: 'tb-1', filename: 'gateway_ingress_voip.pcap', packets: 48291, size: '14.2 MB', duration: 120, status: 'Completed', createdBy: 'usr-2', created: '2026-08-29', aiConfidence: '97.8%', securityStatus: 'A-' },
      { id: 'cap-2', projectId: 'proj-2', testbedId: 'tb-3', filename: 'cloud_gcm_aes256.pcap', packets: 12400, size: '4.8 MB', duration: 60, status: 'Completed', createdBy: 'usr-2', created: '2026-08-29', aiConfidence: '98.5%', securityStatus: 'Secure' },
      { id: 'cap-3', projectId: 'proj-3', testbedId: 'tb-4', filename: 'branch_transport_icmp.pcap', packets: 4200, size: '1.2 MB', duration: 30, status: 'Completed', createdBy: 'usr-2', created: '2026-08-30', aiConfidence: '94.2%', securityStatus: 'C+' }
    ];
  },

  async uploadCapture(captureData, isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch('/api/v1/captures/upload', {
          method: 'POST',
          body: JSON.stringify(captureData)
        });
      } catch (err) {
        console.warn('Backend Captures upload API offline, falling back to mocks:', err.message);
      }
    }
    return {
      ...captureData,
      id: `cap-${Math.floor(Math.random() * 900) + 100}`,
      status: 'Completed',
      created: new Date().toISOString().split('T')[0]
    };
  }
};

// ==========================================
// 4. SECURITY SERVICE
// ==========================================
export const securityService = {
  async getSecurityFindings(isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch('/api/v1/findings');
      } catch (err) {
        console.warn('Backend Findings API offline, falling back to mocks:', err.message);
      }
    }
    return [
      {
        id: 'find-1',
        severity: 'Critical',
        title: 'Legacy Diffie-Hellman Group Key Exchange',
        desc: 'The configuration specifies DH Group 2. Standard cryptography guidelines consider groups below 14 (2048-bit) insecure.',
        affectedConfig: 'IKE DH Group: 2',
        recommendation: 'Configure DH groups to Group 19 (ECDH 256) or Group 14 minimum.'
      },
      {
        id: 'find-2',
        severity: 'High',
        title: 'Perfect Forward Secrecy Deactivated',
        desc: 'Keys are derived directly from the master tunnel key without running fresh ephemeral DH calculations.',
        affectedConfig: 'ESP SA Perfect Forward Secrecy',
        recommendation: 'Enable PFS in ESP security definitions to enforce key isolation.'
      }
    ];
  },

  async runAssessment(testbedId, isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch('/api/v1/security/assessments', {
          method: 'POST',
          body: JSON.stringify({ testbedId })
        });
      } catch (err) {
        console.warn('Backend Assessment API offline, falling back to mocks:', err.message);
      }
    }
    return {
      score: 87,
      risk: 'MEDIUM',
      categories: { cryptography: 'Strong', compliance: 'Compliant', pfs: 'Active', replay: 'Enabled' },
      findings: [],
      recommendations: []
    };
  }
};

// ==========================================
// 5. REPORTS SERVICE
// ==========================================
export const reportsService = {
  async getReports(isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch('/api/v1/reports');
      } catch (err) {
        console.warn('Backend Reports API offline, falling back to mocks:', err.message);
      }
    }
    return [
      {
        id: 'rep-1',
        title: 'Gateway Cryptographic Audit Report',
        type: 'Technical',
        project: 'Production Gateway Security Audit',
        testbed: 'Corporate Main Gateway',
        capture: 'gateway_ingress_voip.pcap',
        riskScore: 87,
        riskLevel: 'Medium',
        created: '2026-08-29',
        status: 'Completed',
        version: 1
      }
    ];
  },

  async createReport(reportForm, isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch('/api/v1/reports', {
          method: 'POST',
          body: JSON.stringify(reportForm)
        });
      } catch (err) {
        console.warn('Backend Reports compile API offline, falling back to mocks:', err.message);
      }
    }
    return {
      id: `rep-${Math.floor(Math.random() * 900) + 100}`,
      title: reportForm.title || 'Audited pipeline Report',
      type: reportForm.reportType || 'Technical',
      riskScore: 87,
      riskLevel: 'Medium',
      created: new Date().toISOString().split('T')[0],
      status: 'Completed',
      version: 1
    };
  }
};

// ==========================================
// 6. DATASETS & MODELS SERVICE
// ==========================================
export const datasetsService = {
  async getDatasets(isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch('/api/v1/datasets');
      } catch (err) {
        console.warn('Backend Datasets API offline, falling back to mocks:', err.message);
      }
    }
    return [
      { id: 'dat-1', name: 'IPSec Tunnel Timing trace library', version: 'v1.4', samples: 154200, protocols: ['ESP', 'IKEv2'], status: 'Validated', created: '2026-08-30' }
    ];
  }
};

export const modelsService = {
  async getModels(isDemoMode) {
    if (!isDemoMode) {
      try {
        return await apiFetch('/api/v1/models');
      } catch (err) {
        console.warn('Backend Models API offline, falling back to mocks:', err.message);
      }
    }
    return [
      { id: 'mod-1', name: 'Traffic Sequence CNN classifier', version: 'v2.1', accuracy: 97.8, precision: 97.4, recall: 98.1, f1: 97.7, status: 'Deployed', created: '2026-08-30' }
    ];
  }
};

// ==========================================
// 7. AUTHENTICATION SERVICE
// ==========================================
export const authService = {
  async login(email, password) {
    try {
      const response = await apiFetch('/api/v1/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      if (response && response.token) {
        localStorage.setItem('cs_token', response.token);
        localStorage.setItem('cs_user_id', response.user.id);
        localStorage.setItem('cs_org_id', response.user.orgId);
        localStorage.setItem('cs_role', response.user.role);
        localStorage.setItem('cs_user_name', response.user.name);
      }
      return response;
    } catch (err) {
      const isNetworkError = err.message.includes('Failed to fetch') || 
                            err.message.includes('NetworkError') || 
                            err.message.includes('Load failed') ||
                            err.message.includes('Failed to read');
      if (!isNetworkError) {
        throw err;
      }
      console.warn('Backend auth login offline, falling back to mocks:', err.message);
      const mockUser = {
        id: 'usr-2',
        name: 'Operator Alpha',
        email: email,
        role: 'Super Admin',
        orgId: 'org-1'
      };
      const mockToken = 'mock-token-' + Date.now();
      localStorage.setItem('cs_token', mockToken);
      localStorage.setItem('cs_user_id', mockUser.id);
      localStorage.setItem('cs_org_id', mockUser.orgId);
      localStorage.setItem('cs_role', mockUser.role);
      localStorage.setItem('cs_user_name', mockUser.name);
      return { token: mockToken, user: mockUser };
    }
  },

  async register(name, email, organization, password) {
    try {
      return await apiFetch('/api/v1/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, organization, password })
      });
    } catch (err) {
      const isNetworkError = err.message.includes('Failed to fetch') || 
                            err.message.includes('NetworkError') || 
                            err.message.includes('Load failed') ||
                            err.message.includes('Failed to read');
      if (!isNetworkError) {
        throw err;
      }
      console.warn('Backend auth register offline, falling back to mocks:', err.message);
      return {
        user: {
          id: 'usr-2',
          name: name,
          email: email,
          role: 'Super Admin',
          orgId: 'org-1'
        },
        organization: {
          id: 'org-1',
          name: organization
        }
      };
    }
  },

  logout() {
    localStorage.removeItem('cs_token');
    localStorage.removeItem('cs_user_id');
    localStorage.removeItem('cs_org_id');
    localStorage.removeItem('cs_role');
    localStorage.removeItem('cs_user_name');
  },

  isAuthenticated() {
    return !!localStorage.getItem('cs_token');
  },

  async me() {
    try {
      return await apiFetch('/api/v1/auth/me');
    } catch (err) {
      const isNetworkError = err.message.includes('Failed to fetch') || 
                            err.message.includes('NetworkError') || 
                            err.message.includes('Load failed') ||
                            err.message.includes('Failed to read');
      if (!isNetworkError) {
        throw err;
      }
      return this.getCurrentUser();
    }
  },

  getCurrentUser() {
    return {
      id: localStorage.getItem('cs_user_id'),
      name: localStorage.getItem('cs_user_name'),
      role: localStorage.getItem('cs_role') || 'Guest',
      orgId: localStorage.getItem('cs_org_id')
    };
  }
};
