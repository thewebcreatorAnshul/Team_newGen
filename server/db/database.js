import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve('server/data');

class Database {
  getTable(name) {
    const tablePath = path.join(DATA_DIR, `${name}.json`);
    if (!fs.existsSync(tablePath)) {
      return [];
    }
    return JSON.parse(fs.readFileSync(tablePath, 'utf8'));
  }

  saveTable(name, data) {
    const tablePath = path.join(DATA_DIR, `${name}.json`);
    fs.writeFileSync(tablePath, JSON.stringify(data, null, 2));
  }

  get organizations() { return this.getTable('organizations'); }
  set organizations(val) { this.saveTable('organizations', val); }

  get users() { return this.getTable('users'); }
  set users(val) { this.saveTable('users', val); }

  get projects() { return this.getTable('projects'); }
  set projects(val) { this.saveTable('projects', val); }

  get testbeds() { return this.getTable('testbeds'); }
  set testbeds(val) { this.saveTable('testbeds', val); }

  get captures() { return this.getTable('captures'); }
  set captures(val) { this.saveTable('captures', val); }

  get findings() { return this.getTable('findings'); }
  set findings(val) { this.saveTable('findings', val); }

  get threats() { return this.getTable('threats'); }
  set threats(val) { this.saveTable('threats', val); }

  get reports() { return this.getTable('reports'); }
  set reports(val) { this.saveTable('reports', val); }

  get datasets() { return this.getTable('datasets'); }
  set datasets(val) { this.saveTable('datasets', val); }

  get models() { return this.getTable('models'); }
  set models(val) { this.saveTable('models', val); }

  get jobs() { return this.getTable('jobs'); }
  set jobs(val) { this.saveTable('jobs', val); }

  get auditLogs() { return this.getTable('auditLogs'); }
  set auditLogs(val) { this.saveTable('auditLogs', val); }

  get aiAnalyses() { return this.getTable('aiAnalyses'); }
  set aiAnalyses(val) { this.saveTable('aiAnalyses', val); }
}

export const dataStore = new Database();
export const db = dataStore;
