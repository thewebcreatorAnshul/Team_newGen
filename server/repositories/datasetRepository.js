import { dataStore } from '../db/database.js';

export const datasetRepository = {
  async findAll(orgId) {
    return dataStore.datasets.filter(d => d.orgId === orgId);
  },

  async findById(id, orgId) {
    return dataStore.datasets.find(d => d.id === id && d.orgId === orgId);
  },

  async create(datasetData, orgId) {
    const datasets = dataStore.datasets;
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
    datasets.push(newDat);
    dataStore.datasets = datasets; // Persist using database setter
    return newDat;
  }
};
export const modelRepository = {
  async findAll(orgId) {
    return dataStore.models.filter(m => m.orgId === orgId);
  },

  async findById(id, orgId) {
    return dataStore.models.find(m => m.id === id && m.orgId === orgId);
  },

  async create(modelData, orgId) {
    const models = dataStore.models;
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
    models.push(newMod);
    dataStore.models = models; // Persist using database setter
    return newMod;
  }
};
