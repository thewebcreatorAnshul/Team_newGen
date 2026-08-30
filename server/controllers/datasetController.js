import { datasetService } from '../services/datasetService.js';
import { modelService } from '../services/modelService.js';
import { dataStore } from '../db/database.js';

export const datasetController = {
  async getDatasets(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await datasetService.listDatasets(orgId);
      res.success(list);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async registerDataset(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const { name } = req.body;
      if (!name) {
        return res.error('BAD_REQUEST', 'Dataset name is required.', 400);
      }
      const dataset = await datasetService.registerDataset(req.body, orgId, userId);
      res.success(dataset);
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  }
};

export const modelController = {
  async getModels(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await modelService.listModels(orgId);
      res.success(list);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async registerModel(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const { name } = req.body;
      if (!name) {
        return res.error('BAD_REQUEST', 'Model name is required.', 400);
      }
      const model = await modelService.registerModel(req.body, orgId, userId);
      res.success(model);
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  }
};

export const systemController = {
  async getHealth(req, res) {
    res.success({
      status: 'Healthy',
      services: {
        api: 'Healthy',
        database: 'Healthy',
        storage: 'Healthy',
        workers: 'Healthy',
        aiService: 'Healthy',
        reportService: 'Healthy'
      }
    });
  },

  async getLogs(req, res) {
    res.success(dataStore.auditLogs);
  },

  async getJobs(req, res) {
    res.success(dataStore.jobs);
  }
};
