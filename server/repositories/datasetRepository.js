import { dataStore } from '../db/database.js';

export const datasetRepository = {
  async findAll(orgId) {
    return dataStore.datasets.filter(d => d.orgId === orgId);
  },

  async findById(id, orgId) {
    return dataStore.datasets.find(d => d.id === id && d.orgId === orgId);
  },

  async create(datasetData, orgId) {
    const newDat = {
      id: `dat-${Math.random().toString(36).substring(2, 6)}`,
      name: datasetData.name,
      version: datasetData.version || '1.0',
      samples: datasetData.samples || 0,
      protocols: datasetData.protocols || ['ESP'],
      status: 'Pending',
      orgId: orgId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    dataStore.datasets.push(newDat);
    return newDat;
  }
};
