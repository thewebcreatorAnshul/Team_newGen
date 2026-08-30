import { modelRepository } from '../repositories/modelRepository.js';
import { dataStore } from '../db/database.js';

export const modelService = {
  async listModels(orgId) {
    return modelRepository.findAll(orgId);
  },

  async getModelDetails(id, orgId) {
    const model = await modelRepository.findById(id, orgId);
    if (!model) throw new Error('Model not found');
    return model;
  },

  async registerModel(modelData, orgId, userId) {
    const model = await modelRepository.create(modelData, orgId);

    dataStore.auditLogs.push({
      id: `log-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      userId,
      action: 'MODEL_REGISTERED',
      resource: 'Models',
      resourceId: model.id,
      result: 'Success',
      orgId
    });

    return model;
  }
};
export const jobService = {
  async listJobs() {
    return dataStore.jobs;
  },

  async createJob(name) {
    const newJob = {
      id: `job-${Math.random().toString(36).substring(2, 6)}`,
      name,
      status: 'Queued',
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    dataStore.jobs.push(newJob);
    return newJob;
  }
};
