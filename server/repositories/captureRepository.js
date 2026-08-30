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
    dataStore.captures.push(newCap);
    return newCap;
  },

  async delete(id, orgId) {
    const index = dataStore.captures.findIndex(c => c.id === id && c.orgId === orgId);
    if (index === -1) return false;
    dataStore.captures.splice(index, 1);
    return true;
  }
};
