import fs from 'node:fs';
import path from 'node:path';
import { dataStore } from './database.js';

const READONLY_DATA_DIR = path.resolve('server/data');
const DATA_DIR = process.env.VERCEL ? '/tmp' : READONLY_DATA_DIR;

const SCHEMAS = {
  organizations: {},
  users: {},
  projects: {},
  testbeds: {},
  captures: {},
  findings: {},
  threats: {},
  reports: {},
  datasets: {},
  models: {},
  jobs: {},
  auditLogs: {},
  aiAnalyses: {}
};

export const runMigrations = async () => {
  console.log('[Migrations] Initializing database synchronization and tables...');
  
  // 1. Establish PostgreSQL database connection and sync cache
  await dataStore.connectAndSync();

  // 2. Ensure data directories exist locally if running file-based database
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  // 3. Sync file backups locally on Vercel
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

  // 4. Inject seed data if the database users table is empty
  const currentUsers = dataStore.users;
  if (currentUsers.length === 0) {
    console.log('[Migrations] Injecting database seeds...');
    seedDatabase();
  } else {
    console.log('[Migrations] Records exist in user database. Migration complete.');
  }
};

const seedDatabase = () => {
  const orgId = 'org-1';

  // Seed organizations
  dataStore.organizations = [
    { id: orgId, name: 'NEW GEN SECURITY SYSTEMS', status: 'Active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];

  // Seed users (with PBKDF2 style passwordHash tags)
  dataStore.users = [
    { id: 'usr-1', email: 'admin@example.com', name: 'System Admin', role: 'System Admin', orgId, passwordHash: 'pbkdf2_sha256$600000$adminpass', twoFactorSecret: 'CIPHERSCOPE2FASECRETKEY', twoFactorEnabled: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'usr-2', email: 'analyst@example.com', name: 'Senior Analyst', role: 'Analyst', orgId, passwordHash: 'pbkdf2_sha256$600000$analystpass', twoFactorSecret: '', twoFactorEnabled: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'usr-3', email: 'researcher@example.com', name: 'AI Researcher', role: 'Researcher', orgId, passwordHash: 'pbkdf2_sha256$600000$researchpass', twoFactorSecret: '', twoFactorEnabled: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'usr-4', email: 'auditor@example.com', name: 'Compliance Auditor', role: 'Security Auditor', orgId, passwordHash: 'pbkdf2_sha256$600000$auditpass', twoFactorSecret: '', twoFactorEnabled: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'usr-5', email: 'member@example.com', name: 'Team Member', role: 'Member', orgId, passwordHash: 'pbkdf2_sha256$600000$memberpass', twoFactorSecret: '', twoFactorEnabled: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];

  // Seed projects
  dataStore.projects = [
    { id: 'proj-1', name: 'Production Gateway Security Audit', desc: 'Active verification audit for corporate primary IPSec gateway.', owner: 'usr-2', orgId, status: 'Active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'proj-2', name: 'Cloud IPsec Tunnel Benchmark', desc: 'Validation and latency benchmark sweep for multi-cloud staging.', owner: 'usr-2', orgId, status: 'Completed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];

  // Seed testbeds
  dataStore.testbeds = [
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

  // Seed captures
  dataStore.captures = [
    { id: 'cap-1', projectId: 'proj-1', orgId, testbedId: 'tb-1', filename: 'gateway_ingress_voip.pcap', packets: 48291, size: '14.2 MB', duration: 120, status: 'Completed', createdBy: 'usr-2', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];

  // Seed findings
  dataStore.findings = [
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

  // Seed threats
  dataStore.threats = [
    { id: 'thr-1', name: 'Weak Key Exchange Downgrade', severity: 'High', likelihood: 'Medium', impact: 'High', affectedComponent: 'IKE Handshake Daemon', status: 'Mitigated', orgId, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];

  // Seed reports
  dataStore.reports = [
    { id: 'rep-1', projectId: 'proj-1', orgId, title: 'Gateway Cryptographic Audit Report', type: 'Technical', riskScore: 87, riskLevel: 'Medium', status: 'Completed', version: 1, createdBy: 'usr-2', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];

  // Seed datasets
  dataStore.datasets = [
    { id: 'dat-1', name: 'IPSec Tunnel Timing trace library', version: 'v1.4', samples: 154200, protocols: ['ESP', 'IKEv2'], status: 'Validated', orgId, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];

  // Seed models
  dataStore.models = [
    { id: 'mod-1', name: 'Traffic Sequence CNN classifier', version: 'v2.1', accuracy: 97.8, precision: 97.4, recall: 98.1, f1: 97.7, status: 'Deployed', orgId, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];

  // Seed jobs
  dataStore.jobs = [
    { id: 'job-1', name: 'PCAP Flow parsing task', status: 'Completed', progress: 100, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ];

  // Seed auditLogs
  dataStore.auditLogs = [
    { id: 'log-1', timestamp: new Date().toISOString(), userId: 'usr-1', action: 'USER_LOGIN', resource: 'Auth', resourceId: 'usr-1', result: 'Success', orgId }
  ];

  console.log('[Migrations] Relational seed data successfully loaded to database.');
};
