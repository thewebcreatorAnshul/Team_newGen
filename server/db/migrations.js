import fs from 'node:fs';
import path from 'node:path';

const READONLY_DATA_DIR = path.resolve('server/data');
const DATA_DIR = process.env.VERCEL ? '/tmp' : READONLY_DATA_DIR;

// Table schema specifications
const SCHEMAS = {
  organizations: {
    id: 'string',
    name: 'string',
    status: 'string',
    createdAt: 'string',
    updatedAt: 'string'
  },
  users: {
    id: 'string',
    email: 'string',
    name: 'string',
    role: 'string',
    orgId: 'string',
    passwordHash: 'string',
    twoFactorSecret: 'string',
    twoFactorEnabled: 'boolean',
    createdAt: 'string',
    updatedAt: 'string'
  },
  projects: {
    id: 'string',
    name: 'string',
    desc: 'string',
    owner: 'string',
    orgId: 'string',
    status: 'string',
    createdAt: 'string',
    updatedAt: 'string'
  },
  testbeds: {
    id: 'string',
    projectId: 'string',
    orgId: 'string',
    name: 'string',
    desc: 'string',
    environment: 'string',
    ipVersion: 'string',
    isActive: 'boolean',
    config: 'object',
    createdAt: 'string',
    updatedAt: 'string'
  },
  captures: {
    id: 'string',
    projectId: 'string',
    orgId: 'string',
    testbedId: 'string',
    filename: 'string',
    packets: 'number',
    size: 'string',
    duration: 'number',
    status: 'string',
    createdBy: 'string',
    createdAt: 'string',
    updatedAt: 'string'
  },
  findings: {
    id: 'string',
    projectId: 'string',
    orgId: 'string',
    testbedId: 'string',
    severity: 'string',
    title: 'string',
    desc: 'string',
    affectedConfig: 'string',
    recommendation: 'string',
    createdAt: 'string',
    updatedAt: 'string'
  },
  threats: {
    id: 'string',
    name: 'string',
    severity: 'string',
    likelihood: 'string',
    impact: 'string',
    affectedComponent: 'string',
    status: 'string',
    orgId: 'string',
    createdAt: 'string',
    updatedAt: 'string'
  },
  reports: {
    id: 'string',
    projectId: 'string',
    orgId: 'string',
    title: 'string',
    type: 'string',
    riskScore: 'number',
    riskLevel: 'string',
    status: 'string',
    version: 'number',
    createdBy: 'string',
    createdAt: 'string',
    updatedAt: 'string'
  },
  datasets: {
    id: 'string',
    name: 'string',
    version: 'string',
    samples: 'number',
    protocols: 'object',
    status: 'string',
    orgId: 'string',
    createdAt: 'string',
    updatedAt: 'string'
  },
  models: {
    id: 'string',
    name: 'string',
    version: 'string',
    accuracy: 'number',
    precision: 'number',
    recall: 'number',
    f1: 'number',
    status: 'string',
    orgId: 'string',
    createdAt: 'string',
    updatedAt: 'string'
  },
  jobs: {
    id: 'string',
    name: 'string',
    status: 'string',
    progress: 'number',
    createdAt: 'string',
    updatedAt: 'string'
  },
  auditLogs: {
    id: 'string',
    timestamp: 'string',
    userId: 'string',
    action: 'string',
    resource: 'string',
    resourceId: 'string',
    result: 'string',
    orgId: 'string'
  },
  aiAnalyses: {
    id: 'string',
    captureId: 'string',
    predictedClass: 'string',
    confidence: 'number',
    features: 'object',
    ikeVersion: 'string',
    createdAt: 'string'
  }
};

export const runMigrations = () => {
  console.log('[Migrations] Initializing relational schema migration checklist...');
  
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  // Copy read-only JSON files to /tmp if running on Vercel
  if (process.env.VERCEL) {
    for (const tableName of Object.keys(SCHEMAS)) {
      const srcPath = path.join(READONLY_DATA_DIR, `${tableName}.json`);
      const destPath = path.join(DATA_DIR, `${tableName}.json`);
      if (fs.existsSync(srcPath) && !fs.existsSync(destPath)) {
        try {
          fs.writeFileSync(destPath, fs.readFileSync(srcPath));
        } catch (e) {
          console.error(`Failed to copy seed file ${tableName}.json to /tmp:`, e);
        }
      }
    }
  }

  // Create table files if missing
  for (const tableName of Object.keys(SCHEMAS)) {
    const tablePath = path.join(DATA_DIR, `${tableName}.json`);
    if (!fs.existsSync(tablePath)) {
      console.log(`[Migrations] Creating table: ${tableName}...`);
      fs.writeFileSync(tablePath, JSON.stringify([], null, 2));
    }
  }

  // Run database seeds if tables are empty
  seedDatabase();
};

const seedDatabase = () => {
  const usersPath = path.join(DATA_DIR, 'users.json');
  const usersData = JSON.parse(fs.readFileSync(usersPath, 'utf8'));

  if (usersData.length > 0) {
    console.log('[Migrations] Database already contains records. Skipping seed injection.');
    return;
  }

  console.log('[Migrations] Injecting development database seeds...');

  const orgId = 'org-1';
  const orgs = [
    { id: orgId, name: 'NEW GEN SECURITY SYSTEMS', status: 'Active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'organizations.json'), JSON.stringify(orgs, null, 2));

  // Seed Users with simple mock passwords (not hashed yet but labeled passwordHash)
  const users = [
    { id: 'usr-1', email: 'admin@example.com', name: 'System Admin', role: 'System Admin', orgId, passwordHash: 'pbkdf2_sha256$600000$adminpass', twoFactorSecret: 'CIPHERSCOPE2FASECRETKEY', twoFactorEnabled: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'usr-2', email: 'analyst@example.com', name: 'Senior Analyst', role: 'Analyst', orgId, passwordHash: 'pbkdf2_sha256$600000$analystpass', twoFactorSecret: '', twoFactorEnabled: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'usr-3', email: 'researcher@example.com', name: 'AI Researcher', role: 'Researcher', orgId, passwordHash: 'pbkdf2_sha256$600000$researchpass', twoFactorSecret: '', twoFactorEnabled: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'usr-4', email: 'auditor@example.com', name: 'Compliance Auditor', role: 'Security Auditor', orgId, passwordHash: 'pbkdf2_sha256$600000$auditpass', twoFactorSecret: '', twoFactorEnabled: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'usr-5', email: 'member@example.com', name: 'Team Member', role: 'Member', orgId, passwordHash: 'pbkdf2_sha256$600000$memberpass', twoFactorSecret: '', twoFactorEnabled: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

  const projects = [
    { id: 'proj-1', name: 'Production Gateway Security Audit', desc: 'Active verification audit for corporate primary IPSec gateway.', owner: 'usr-2', orgId, status: 'Active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'proj-2', name: 'Cloud IPsec Tunnel Benchmark', desc: 'Validation and latency benchmark sweep for multi-cloud staging.', owner: 'usr-2', orgId, status: 'Completed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'projects.json'), JSON.stringify(projects, null, 2));

  const testbeds = [
    {
      id: 'tb-1',
      projectId: 'proj-1',
      orgId,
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
      orgId,
      name: 'Staging Gateway',
      desc: 'Staging node configurations test interfaces.',
      environment: 'Staging Lab',
      ipVersion: 'IPv4',
      isActive: false,
      config: { mode: 'Tunnel', protocol: 'ESP', encryption: 'AES-256-GCM', authentication: 'AEAD', ikeVersion: 'IKEv2', dhGroup: 19, pfs: true, lifetime: 28800, replayProtection: true },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'testbeds.json'), JSON.stringify(testbeds, null, 2));

  const captures = [
    { id: 'cap-1', projectId: 'proj-1', orgId, testbedId: 'tb-1', filename: 'gateway_ingress_voip.pcap', packets: 48291, size: '14.2 MB', duration: 120, status: 'Completed', createdBy: 'usr-2', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'captures.json'), JSON.stringify(captures, null, 2));

  const findings = [
    {
      id: 'find-1',
      projectId: 'proj-1',
      orgId,
      testbedId: 'tb-1',
      severity: 'High',
      title: 'Extended Security Association Lifetime',
      desc: 'The SA lifetime is configured above recommendations, increasing vulnerability to cryptanalysis key sweeps.',
      affectedConfig: 'lifetime=86400s',
      recommendation: 'Configure SA lifetime parameter limit to 28800 seconds maximum.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'findings.json'), JSON.stringify(findings, null, 2));

  const threats = [
    { id: 'thr-1', name: 'Weak Key Exchange Downgrade', severity: 'High', likelihood: 'Medium', impact: 'High', affectedComponent: 'IKE Handshake Daemon', status: 'Mitigated', orgId, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'threats.json'), JSON.stringify(threats, null, 2));

  const reports = [
    { id: 'rep-1', projectId: 'proj-1', orgId, title: 'Gateway Cryptographic Audit Report', type: 'Technical', riskScore: 87, riskLevel: 'Medium', status: 'Completed', version: 1, createdBy: 'usr-2', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'reports.json'), JSON.stringify(reports, null, 2));

  const datasets = [
    { id: 'dat-1', name: 'IPSec Tunnel Timing trace library', version: 'v1.4', samples: 154200, protocols: ['ESP', 'IKEv2'], status: 'Validated', orgId, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'datasets.json'), JSON.stringify(datasets, null, 2));

  const models = [
    { id: 'mod-1', name: 'Traffic Sequence CNN classifier', version: 'v2.1', accuracy: 97.8, precision: 97.4, recall: 98.1, f1: 97.7, status: 'Deployed', orgId, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'models.json'), JSON.stringify(models, null, 2));

  const jobs = [
    { id: 'job-1', name: 'PCAP Flow parsing task', status: 'Completed', progress: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'jobs.json'), JSON.stringify(jobs, null, 2));

  const auditLogs = [
    { id: 'log-1', timestamp: new Date().toISOString(), userId: 'usr-1', action: 'USER_LOGIN', resource: 'Auth', resourceId: 'usr-1', result: 'Success', orgId }
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'auditLogs.json'), JSON.stringify(auditLogs, null, 2));

  console.log('[Migrations] Relational seed data successfully loaded.');
};
