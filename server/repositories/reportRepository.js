import { dataStore } from '../db/database.js';

export const reportRepository = {
  async findAll(orgId) {
    return dataStore.reports.filter(r => r.orgId === orgId);
  },

  async findByProject(projectId, orgId) {
    return dataStore.reports.filter(r => r.projectId === projectId && r.orgId === orgId);
  },

  async findById(id, orgId) {
    return dataStore.reports.find(r => r.id === id && r.orgId === orgId);
  },

  async create(reportData, orgId, userId) {
    const newRep = {
      id: `rep-${Math.random().toString(36).substring(2, 6)}`,
      projectId: reportData.projectId,
      orgId: orgId,
      title: reportData.title || 'Untitled Cryptographic Audit Report',
      type: reportData.type || 'Technical',
      project: reportData.projectName || 'Default Project',
      testbed: reportData.testbedName || 'Default Testbed',
      capture: reportData.captureName || 'N/A',
      riskScore: reportData.riskScore || 100,
      riskLevel: reportData.riskLevel || 'Low',
      status: 'Completed',
      version: reportData.version || 1,
      createdBy: userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    dataStore.reports.push(newRep);
    return newRep;
  },

  async delete(id, orgId) {
    const index = dataStore.reports.findIndex(r => r.id === id && r.orgId === orgId);
    if (index === -1) return false;
    dataStore.reports.splice(index, 1);
    return true;
  }
};
