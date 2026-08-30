import { dataStore } from '../db/database.js';

export const testbedRepository = {
  async findAll(orgId) {
    return dataStore.testbeds.filter(t => t.orgId === orgId);
  },

  async findByProject(projectId, orgId) {
    return dataStore.testbeds.filter(t => t.projectId === projectId && t.orgId === orgId);
  },

  async findById(id, orgId) {
    return dataStore.testbeds.find(t => t.id === id && t.orgId === orgId);
  },

  async create(testbedData, orgId) {
    const testbeds = dataStore.testbeds;
    const newTb = {
      id: `tb-${Math.random().toString(36).substring(2, 6)}`,
      projectId: testbedData.projectId,
      orgId: orgId,
      name: testbedData.name,
      desc: testbedData.desc,
      environment: testbedData.environment || 'Laboratory 1',
      ipVersion: testbedData.ipVersion || 'IPv4',
      isActive: false,
      config: testbedData.config || { mode: 'Tunnel', protocol: 'ESP', encryption: 'AES-256-GCM', authentication: 'AEAD', ikeVersion: 'IKEv2', dhGroup: 19, pfs: true, lifetime: 28800, replayProtection: true },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    testbeds.push(newTb);
    dataStore.testbeds = testbeds; // Persist using database setter
    return newTb;
  },

  async update(id, updateData, orgId) {
    const testbeds = dataStore.testbeds;
    const tb = testbeds.find(t => t.id === id && t.orgId === orgId);
    if (!tb) return null;
    
    if (updateData.name !== undefined) tb.name = updateData.name;
    if (updateData.desc !== undefined) tb.desc = updateData.desc;
    if (updateData.isActive !== undefined) tb.isActive = updateData.isActive;
    if (updateData.config !== undefined) tb.config = { ...tb.config, ...updateData.config };
    tb.updatedAt = new Date().toISOString();
    
    dataStore.testbeds = testbeds; // Persist using database setter
    return tb;
  },

  async delete(id, orgId) {
    const testbeds = dataStore.testbeds;
    const index = testbeds.findIndex(t => t.id === id && t.orgId === orgId);
    if (index === -1) return false;
    
    testbeds.splice(index, 1);
    dataStore.testbeds = testbeds; // Persist using database setter
    return true;
  }
};
