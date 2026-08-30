import { testbedService } from '../services/testbedService.js';

export const testbedController = {
  async getTestbeds(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await testbedService.listTestbeds(orgId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getTestbed(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const testbed = await testbedService.getTestbedDetails(req.params.id, orgId);
      res.json(testbed);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },

  async createTestbed(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const testbed = await testbedService.createTestbed(req.body, orgId, userId);
      res.status(201).json(testbed);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async startTestbed(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const testbed = await testbedService.toggleStatus(req.params.id, orgId, userId, true);
      res.json({ started: true, testbed });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async stopTestbed(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const testbed = await testbedService.toggleStatus(req.params.id, orgId, userId, false);
      res.json({ stopped: true, testbed });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
