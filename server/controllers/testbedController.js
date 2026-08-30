import { testbedService } from '../services/testbedService.js';

export const testbedController = {
  async getTestbeds(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await testbedService.listTestbeds(orgId);
      res.success(list);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async getTestbed(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const testbed = await testbedService.getTestbedDetails(req.params.id, orgId);
      res.success(testbed);
    } catch (err) {
      res.error('NOT_FOUND', err.message, 404);
    }
  },

  async createTestbed(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      
      const { name, projectId } = req.body;
      if (!name || !projectId) {
        return res.error('BAD_REQUEST', 'Testbed label name and projectId are required.', 400);
      }

      const testbed = await testbedService.createTestbed(req.body, orgId, userId);
      res.success(testbed);
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  },

  async startTestbed(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const testbed = await testbedService.toggleStatus(req.params.id, orgId, userId, true);
      res.success(testbed);
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  },

  async stopTestbed(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const testbed = await testbedService.toggleStatus(req.params.id, orgId, userId, false);
      res.success(testbed);
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  }
};
