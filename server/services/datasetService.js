import { datasetRepository } from '../repositories/datasetRepository.js';
import { dataStore } from '../db/database.js';

export const datasetService = {
  async listDatasets(orgId) {
    return datasetRepository.findAll(orgId);
  },

  async getDatasetDetails(id, orgId) {
    const dataset = await datasetRepository.findById(id, orgId);
    if (!dataset) throw new Error('Dataset not found');
    return dataset;
  },

  async registerDataset(datasetData, orgId, userId) {
    const dataset = await datasetRepository.create(datasetData, orgId);
    
    // Correctly fetch, push, and assign back using dataStore setter
    const logs = dataStore.auditLogs;
    logs.push({
      id: `log-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      userId,
      action: 'DATASET_UPLOADED',
      resource: 'Datasets',
      resourceId: dataset.id,
      result: 'Success',
      orgId
    });
    dataStore.auditLogs = logs;

    return dataset;
  }
};
