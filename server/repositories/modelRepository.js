import { dataStore } from '../db/database.js';

export const modelRepository = {
  async findAll(orgId) {
    return dataStore.models.filter(m => m.orgId === orgId);
  },

  async findById(id, orgId) {
    return dataStore.models.find(m => m.id === id && m.orgId === orgId);
  },

  async create(modelData, orgId) {
    const newMod = {
      id: `mod-${Math.random().toString(36).substring(2, 6)}`,
      name: modelData.name,
      version: modelData.version || '1.0',
      accuracy: modelData.accuracy || 95.0,
      precision: modelData.precision || 95.0,
      recall: modelData.recall || 95.0,
      f1: modelData.f1 || 95.0,
      status: 'Pending',
      orgId: orgId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    dataStore.models.push(newMod);
    return newMod;
  }
};
