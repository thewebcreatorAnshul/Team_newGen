import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';

const READONLY_DATA_DIR = path.resolve('server/data');
const DATA_DIR = process.env.VERCEL ? '/tmp' : READONLY_DATA_DIR;

class Database {
  constructor() {
    this.cache = {};
    this.usePg = !!process.env.DATABASE_URL;
    if (this.usePg) {
      this.pool = new pg.Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
      });
    }
  }

  async connectAndSync() {
    if (!this.usePg) return;

    try {
      // 1. Create structured tables if they don't exist
      await this.pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id VARCHAR(50) PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          name VARCHAR(255) NOT NULL,
          password_hash VARCHAR(255) NOT NULL,
          role VARCHAR(50) NOT NULL,
          status VARCHAR(50) NOT NULL,
          email_verified BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          last_login_at TIMESTAMP WITH TIME ZONE
        );

        CREATE TABLE IF NOT EXISTS json_tables (
          name VARCHAR(50) PRIMARY KEY,
          data JSONB NOT NULL
        );
      `);

      // 2. Load users table from PostgreSQL to cache
      const usersRes = await this.pool.query('SELECT * FROM users');
      this.cache['users'] = usersRes.rows.map(r => ({
        id: r.id,
        email: r.email,
        name: r.name,
        role: r.role,
        status: r.status,
        emailVerified: r.email_verified,
        passwordHash: r.password_hash,
        createdAt: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
        updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : new Date().toISOString(),
        lastLoginAt: r.last_login_at ? new Date(r.last_login_at).toISOString() : null
      }));

      // 3. Load other tables from json_tables
      const tablesRes = await this.pool.query('SELECT * FROM json_tables');
      for (const row of tablesRes.rows) {
        this.cache[row.name] = row.data;
      }
      
      console.log('[Database] Synced cache from PostgreSQL successfully.');
    } catch (e) {
      console.error('[Database] Failed to sync with PostgreSQL, falling back to local files:', e);
      this.usePg = false;
    }
  }

  getTable(name) {
    if (this.usePg) {
      if (this.cache[name] === undefined) {
        this.cache[name] = [];
      }
      return this.cache[name];
    }

    const tablePath = path.join(DATA_DIR, `${name}.json`);
    
    // Copy existing data to /tmp if running on Vercel
    if (process.env.VERCEL && !fs.existsSync(tablePath)) {
      const srcPath = path.join(READONLY_DATA_DIR, `${name}.json`);
      if (fs.existsSync(srcPath)) {
        try {
          fs.writeFileSync(tablePath, fs.readFileSync(srcPath));
        } catch (e) {
          console.error(`Failed to copy table ${name}.json to /tmp:`, e);
        }
      }
    }

    if (!fs.existsSync(tablePath)) {
      return [];
    }
    try {
      return JSON.parse(fs.readFileSync(tablePath, 'utf8'));
    } catch (e) {
      console.error(`Failed to parse table ${name}:`, e);
      return [];
    }
  }

  saveTable(name, data) {
    if (this.usePg) {
      this.cache[name] = data;
      // Async write-behind to PostgreSQL
      if (name === 'users') {
        this.persistUsersToPg(data);
      } else {
        this.persistJsonTableToPg(name, data);
      }
      return;
    }

    const tablePath = path.join(DATA_DIR, `${name}.json`);
    try {
      fs.writeFileSync(tablePath, JSON.stringify(data, null, 2));
    } catch (e) {
      console.error(`Failed to save table ${name}:`, e);
    }
  }

  async persistUsersToPg(users) {
    try {
      const client = await this.pool.connect();
      try {
        await client.query('BEGIN');
        for (const u of users) {
          await client.query(`
            INSERT INTO users (id, email, name, password_hash, role, status, email_verified, created_at, updated_at, last_login_at)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
            ON CONFLICT (id) DO UPDATE SET
              email = EXCLUDED.email,
              name = EXCLUDED.name,
              password_hash = EXCLUDED.password_hash,
              role = EXCLUDED.role,
              status = EXCLUDED.status,
              email_verified = EXCLUDED.email_verified,
              updated_at = EXCLUDED.updated_at,
              last_login_at = EXCLUDED.last_login_at
          `, [
            u.id,
            u.email,
            u.name,
            u.passwordHash || '',
            u.role || 'Member',
            u.status || 'Active',
            u.emailVerified || false,
            u.createdAt || new Date().toISOString(),
            u.updatedAt || new Date().toISOString(),
            u.lastLoginAt || null
          ]);
        }
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
    } catch (e) {
      console.error('[Database] Failed to persist users to pg:', e);
    }
  }

  async persistJsonTableToPg(name, data) {
    try {
      await this.pool.query(`
        INSERT INTO json_tables (name, data)
        VALUES ($1, $2)
        ON CONFLICT (name) DO UPDATE SET data = EXCLUDED.data
      `, [name, JSON.stringify(data)]);
    } catch (e) {
      console.error(`[Database] Failed to persist json table ${name} to pg:`, e);
    }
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
