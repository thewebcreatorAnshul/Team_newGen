import { reportService } from '../services/reportService.js';
import { reportRepository } from '../repositories/reportRepository.js';

export const reportController = {
  async getReports(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await reportRepository.findAll(orgId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getReport(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const report = await reportRepository.findById(req.params.id, orgId);
      if (!report) return res.status(404).json({ error: 'Report not found' });
      res.json(report);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async createReport(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const { projectId, testbedId, captureId } = req.body;
      const report = await reportService.generateReport(projectId, testbedId, captureId, orgId, userId);
      res.status(201).json(report);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
