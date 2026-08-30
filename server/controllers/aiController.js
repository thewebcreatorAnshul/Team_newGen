import { aiService } from '../services/aiService.js';
import { modelService } from '../services/modelService.js';

export const aiController = {
  async getModels(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const models = await modelService.listModels(orgId);
      res.success(models);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async runTrafficClassification(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const { captureId } = req.body;
      if (!captureId) {
        return res.error('BAD_REQUEST', 'captureId parameter is required.', 400);
      }
      const result = await aiService.classifyTraffic(captureId, orgId);
      res.success(result);
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  }
};
