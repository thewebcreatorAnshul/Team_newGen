import { securityService } from '../services/securityService.js';
import { securityRepository } from '../repositories/securityRepository.js';

export const securityController = {
  async getAssessments(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const findings = await securityRepository.findFindings(orgId);
      // Group findings into a structured simulation score format
      const score = findings.length > 0 ? Math.max(40, 100 - findings.length * 15) : 100;
      res.json([{
        id: 'sec-1',
        score,
        risk: score < 50 ? 'HIGH' : score < 85 ? 'MEDIUM' : 'LOW',
        findings
      }]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async runAssessment(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const { testbedId } = req.body;
      const assessment = await securityService.performAssessment(testbedId, orgId);
      res.json(assessment);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getFindings(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await securityRepository.findFindings(orgId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
