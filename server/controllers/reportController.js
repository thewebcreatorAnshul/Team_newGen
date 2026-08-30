import { reportService } from '../services/reportService.js';
import { reportRepository } from '../repositories/reportRepository.js';

export const reportController = {
  async getReports(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await reportRepository.findAll(orgId);
      res.success(list);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async getReport(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const report = await reportRepository.findById(req.params.id, orgId);
      if (!report) return res.error('NOT_FOUND', 'Report trace file not found.', 404);
      res.success(report);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async createReport(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const { projectId, testbedId, captureId } = req.body;
      if (!projectId || !testbedId) {
        return res.error('BAD_REQUEST', 'projectId and testbedId parameters are required.', 400);
      }
      const report = await reportService.generateReport(projectId, testbedId, captureId, orgId, userId);
      res.success(report);
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  }
};
