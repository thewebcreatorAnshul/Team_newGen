import { datasetService } from '../services/datasetService.js';
import { modelService } from '../services/modelService.js';
import { jobService } from '../services/modelService.js'; // imported from modelService file where jobService was bundled
import { dataStore } from '../db/database.js';

export const datasetController = {
  async getDatasets(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await datasetService.listDatasets(orgId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async registerDataset(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const dataset = await datasetService.registerDataset(req.body, orgId, userId);
      res.status(201).json(dataset);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};

export const modelController = {
  async getModels(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await modelService.listModels(orgId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async registerModel(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const model = await modelService.registerModel(req.body, orgId, userId);
      res.status(201).json(model);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};

export const systemController = {
  async getHealth(req, res) {
    res.json({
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
    res.json(dataStore.auditLogs);
  },

  async getJobs(req, res) {
    res.json(dataStore.jobs);
  }
};
