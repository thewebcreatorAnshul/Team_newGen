import { securityService } from '../services/securityService.js';
import { securityRepository } from '../repositories/securityRepository.js';

export const securityController = {
  async getAssessments(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const findings = await securityRepository.findFindings(orgId);
      const score = findings.length > 0 ? Math.max(40, 100 - findings.length * 15) : 100;
      
      res.success([{
        id: 'sec-1',
        score,
        risk: score < 50 ? 'HIGH' : score < 85 ? 'MEDIUM' : 'LOW',
        findings
      }]);
    } catch (err) {
      res.error('INTERNAL_SERVER_ERROR', err.message, 500);
    }
  },

  async getAssessment(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const testbedId = req.params.id;
      const assessment = await securityService.performAssessment(testbedId, orgId);
      res.success(assessment);
    } catch (err) {
      res.error('NOT_FOUND', err.message, 404);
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
      res.error('INTERNAL_SERVER_ERROR', err.message, 500);
    }
  }
};
