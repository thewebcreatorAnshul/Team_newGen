import { aiService } from '../services/aiService.js';
import { modelService } from '../services/modelService.js';

export const aiController = {
  async getModels(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const models = await modelService.listModels(orgId);
      res.json(models);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async runTrafficClassification(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const { captureId } = req.body;
      const result = await aiService.classifyTraffic(captureId, orgId);
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
