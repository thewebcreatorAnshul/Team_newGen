import { captureService } from '../services/captureService.js';

export const captureController = {
  async getCaptures(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await captureService.listCaptures(orgId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getCapture(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const capture = await captureService.getCaptureDetails(req.params.id, orgId);
      res.json(capture);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },

  async uploadCapture(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const { filename, size, packets, duration, projectId, testbedId } = req.body;
      const fileData = { filename, size: size || 1024 * 1024, packets, duration };
      
      const capture = await captureService.uploadCapture(fileData, projectId, testbedId, orgId, userId);
      res.status(201).json(capture);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
