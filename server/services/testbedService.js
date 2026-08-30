import { testbedRepository } from '../repositories/testbedRepository.js';
import { dataStore } from '../db/database.js';

export const testbedService = {
  async listTestbeds(orgId) {
    return testbedRepository.findAll(orgId);
  },

  async getTestbedDetails(id, orgId) {
    const testbed = await testbedRepository.findById(id, orgId);
    if (!testbed) throw new Error('Testbed not found');
    return testbed;
  },

  async createTestbed(testbedData, orgId, userId) {
    const testbed = await testbedRepository.create(testbedData, orgId);
    
    dataStore.auditLogs.push({
      id: `log-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      userId,
      action: 'TESTBED_CREATED',
      resource: 'Testbeds',
      resourceId: testbed.id,
      result: 'Success',
      orgId
    });

    return testbed;
  },

  async toggleStatus(id, orgId, userId, start = true) {
    const testbed = await testbedRepository.findById(id, orgId);
    if (!testbed) throw new Error('Testbed not found');

    testbed.isActive = start;
    testbed.updatedAt = new Date().toISOString();

    dataStore.auditLogs.push({
      id: `log-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      userId,
      action: start ? 'TESTBED_STARTED' : 'TESTBED_STOPPED',
      resource: 'Testbeds',
      resourceId: id,
      result: 'Success',
      orgId
    });

    return testbed;
  }
};
