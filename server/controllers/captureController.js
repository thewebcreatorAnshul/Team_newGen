import { captureService } from '../services/captureService.js';
import { securityService } from '../services/securityService.js';
import { securityRepository } from '../repositories/securityRepository.js';

export const captureController = {
  async getCaptures(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await captureService.listCaptures(orgId);
      res.success(list);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async getCapture(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const capture = await captureService.getCaptureDetails(req.params.id, orgId);
      res.success(capture);
    } catch (err) {
      res.error('NOT_FOUND', err.message, 404);
    }
  },

  async uploadCapture(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      
      const { filename, size, packets, duration, projectId, testbedId } = req.body;
      if (!filename || !projectId || !testbedId) {
        return res.error('BAD_REQUEST', 'Filename, projectId, and testbedId are required.', 400);
      }

      const fileData = { filename, size: size || 1024 * 1024, packets, duration };
      const capture = await captureService.uploadCapture(fileData, projectId, testbedId, orgId, userId);
      res.success(capture);
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  }
};

export const securityController = {
  async getAssessments(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await securityService.performAssessment(req.query.testbedId || 'tb-1', orgId);
      res.success([list]);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async runAssessment(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const { testbedId } = req.body;
      if (!testbedId) {
        return res.error('BAD_REQUEST', 'testbedId parameter is required.', 400);
      }
      const assessment = await securityService.performAssessment(testbedId, orgId);
      res.success(assessment);
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  },

  async getFindings(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await securityRepository.findFindings(orgId);
      res.success(list);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  }
};
