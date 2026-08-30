import { dataStore } from '../db/database.js';

export const captureRepository = {
  async findAll(orgId) {
    return dataStore.captures.filter(c => c.orgId === orgId);
  },

  async findByProject(projectId, orgId) {
    return dataStore.captures.filter(c => c.projectId === projectId && c.orgId === orgId);
  },

  async findById(id, orgId) {
    return dataStore.captures.find(c => c.id === id && c.orgId === orgId);
  },

  async create(captureData, orgId, userId) {
    const captures = dataStore.captures;
    const newCap = {
      id: `cap-${Math.random().toString(36).substring(2, 6)}`,
      projectId: captureData.projectId,
      orgId: orgId,
      testbedId: captureData.testbedId,
      filename: captureData.filename || 'network_capture.pcap',
      packets: captureData.packets || 100,
      size: captureData.size || '10 KB',
      duration: captureData.duration || 10,
      status: captureData.status || 'Completed',
      createdBy: userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    captures.push(newCap);
    dataStore.captures = captures; // Persist using database setter
    return newCap;
  },

  async delete(id, orgId) {
    const captures = dataStore.captures;
    const index = captures.findIndex(c => c.id === id && c.orgId === orgId);
    if (index === -1) return false;
    
    captures.splice(index, 1);
    dataStore.captures = captures; // Persist using database setter
    return true;
  }
};
