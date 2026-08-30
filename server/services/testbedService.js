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
    
    // Log action using dataStore setter
    const logs = dataStore.auditLogs;
    logs.push({
      id: `log-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      userId,
      action: 'TESTBED_CREATED',
      resource: 'Testbeds',
      resourceId: testbed.id,
      result: 'Success',
      orgId
    });
    dataStore.auditLogs = logs;

    return testbed;
  },

  async toggleStatus(id, orgId, userId, start = true) {
    // Persist status updates to the database repository
    const testbed = await testbedRepository.update(id, { isActive: start }, orgId);
    if (!testbed) throw new Error('Testbed not found');

    // Log action using dataStore setter
    const logs = dataStore.auditLogs;
    logs.push({
      id: `log-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      userId,
      action: start ? 'TESTBED_STARTED' : 'TESTBED_STOPPED',
      resource: 'Testbeds',
      resourceId: id,
      result: 'Success',
      orgId
    });
    dataStore.auditLogs = logs;

    return testbed;
  }
};
