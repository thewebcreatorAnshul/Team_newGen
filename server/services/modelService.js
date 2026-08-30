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

    // Correctly fetch, push, and assign back using dataStore setter
    const logs = dataStore.auditLogs;
    logs.push({
      id: `log-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      userId,
      action: 'MODEL_REGISTERED',
      resource: 'Models',
      resourceId: model.id,
      result: 'Success',
      orgId
    });
    dataStore.auditLogs = logs;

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
    
    // Correctly fetch, push, and assign back using dataStore setter
    const currentJobs = dataStore.jobs;
    currentJobs.push(newJob);
    dataStore.jobs = currentJobs;

    return newJob;
  }
};
